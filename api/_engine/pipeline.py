"""End-to-end pipeline: PDF bytes (in memory) -> verified JSON payload."""

from __future__ import annotations

import csv
import io
import time

from .amounts import fmt
from .layout import page_lines
from .reconcile import TOLERANCE, Reconciliation, reconcile
from .statement import ParsedStatement, Transaction, parse_statement

ENGINE_NAME = "saldoproof-engine"
ENGINE_VERSION = "1.0.0"
FREE_PREVIEW_ROWS = 10
MAX_PAGES = 60


class EngineError(Exception):
    def __init__(self, status: int, code: str, message: str):
        super().__init__(message)
        self.status = status
        self.code = code
        self.message = message


def _iso(d):
    return d.isoformat() if d else None


def _txn_json(t: Transaction, rec: Reconciliation) -> dict:
    check = rec.row_checks[t.index - 1]
    return {
        "index": t.index,
        "page": t.page,
        "date": _iso(t.date),
        "value_date": _iso(t.value_date),
        "description": t.description,
        "reference": t.reference,
        "debit": fmt(t.debit),
        "credit": fmt(t.credit),
        "amount": fmt(t.amount),
        "balance": fmt(t.balance),
        "expected_balance": fmt(check.expected),
        "row_verified": check.ok,
        "row_diff": fmt(check.diff),
        "diagnosis": check.diagnosis,
        "diagnosis_code": check.diagnosis_code,
    }


def to_csv(rows: list[dict]) -> str:
    """RFC 4180 CSV with ISO dates and dot decimals — safe for machine import."""
    buf = io.StringIO()
    w = csv.writer(buf, lineterminator="\n")
    w.writerow(["Date", "Value date", "Description", "Reference", "Debit", "Credit", "Amount", "Balance", "Row verified"])
    for r in rows:
        w.writerow([
            r["date"], r["value_date"] or "", r["description"], r["reference"], r["debit"] or "",
            r["credit"] or "", r["amount"], r["balance"] or "",
            "" if r["row_verified"] is None else ("yes" if r["row_verified"] else "NO"),
        ])
    return buf.getvalue()


def build_payload(stmt: ParsedStatement, rec: Reconciliation, *, unlocked: bool, started: float) -> dict:
    all_rows = [_txn_json(t, rec) for t in stmt.transactions]
    limit = len(all_rows) if unlocked else FREE_PREVIEW_ROWS
    visible = all_rows[:limit]
    first_fail = rec.first_failure
    fail_txn = stmt.transactions[first_fail.index - 1] if first_fail else None

    warnings = stmt.warnings + rec.warnings
    if first_fail:
        warnings.insert(0, {
            "code": "ROW_MISMATCH",
            "severity": "error",
            "row": first_fail.index,
            "params": {"row": first_fail.index, "page": fail_txn.page},
            "message": f"Row {first_fail.index} (page {fail_txn.page}, {fail_txn.date.isoformat()}): expected balance "
            f"{fmt(first_fail.expected)}, statement prints {fmt(first_fail.stated)} "
            f"(off by {fmt(first_fail.diff)}). {first_fail.diagnosis}",
        })

    return {
        "verified": rec.verified,
        "status": rec.status,
        "engine": {"name": ENGINE_NAME, "version": ENGINE_VERSION},
        "processing": {
            "in_memory": True,
            "retention": "none",
            "pages": stmt.pages,
            "duration_ms": round((time.perf_counter() - started) * 1000, 1),
        },
        "statement": {
            "account_holder": stmt.account_holder,
            "iban": stmt.iban,
            "iban_valid": stmt.iban_valid,
            "currency": stmt.currency,
            "currency_source": stmt.currency_source,
            "period_start": _iso(stmt.period_start),
            "period_end": _iso(stmt.period_end),
            "decimal_style": stmt.decimal_style,
            "date_format": stmt.date_format,
            "columns": [
                {"kind": c.kind, "label": c.label, "x0": round(c.x0, 1), "x1": round(c.x1, 1)} for c in stmt.columns
            ],
        },
        "summary": {
            "opening_balance": fmt(rec.opening),
            "opening_source": rec.opening_source,
            "total_credits": fmt(rec.total_credits),
            "total_debits": fmt(rec.total_debits),
            "credit_count": rec.credit_count,
            "debit_count": rec.debit_count,
            "net_change": fmt(rec.total_credits - rec.total_debits),
            "calculated_closing": fmt(rec.calculated_closing),
            "stated_closing": fmt(rec.closing_stated),
            "closing_source": rec.closing_source,
            "discrepancy": fmt(rec.discrepancy),
            "tolerance": fmt(TOLERANCE),
            "transaction_count": len(all_rows),
            "rows_verified": rec.rows_verified,
            "rows_failed": rec.rows_failed,
            "rows_unchecked": sum(1 for c in rec.row_checks if c.ok is None),
        },
        "first_failure": (
            {
                "row": first_fail.index,
                "page": fail_txn.page,
                "expected": fmt(first_fail.expected),
                "stated": fmt(first_fail.stated),
                "diff": fmt(first_fail.diff),
                "diagnosis": first_fail.diagnosis,
                "diagnosis_code": first_fail.diagnosis_code,
            }
            if first_fail
            else None
        ),
        "row_checks": [{"index": c.index, "ok": c.ok} for c in rec.row_checks],
        "transactions": visible,
        # Rows that break the balance chain are always disclosed, even outside the free preview:
        # a verification tool must never hide the evidence of its own verdict.
        "flagged_rows": [r for r in all_rows[limit:] if r["row_verified"] is False],
        "access": {
            "unlocked": unlocked,
            "preview_limit": FREE_PREVIEW_ROWS,
            "visible_rows": len(visible),
            "locked_rows": len(all_rows) - len(visible),
        },
        "warnings": warnings,
        "csv_preview": to_csv(visible),
    }


def analyze_pdf(data: bytes, *, unlocked: bool = False) -> dict:
    """Parse and verify a statement held entirely in memory. Nothing touches disk."""
    import pdfplumber  # local import keeps module import cheap for tests of pure helpers

    started = time.perf_counter()
    if not data.startswith(b"%PDF"):
        raise EngineError(415, "NOT_A_PDF", "The uploaded file is not a PDF.")

    buffer = io.BytesIO(data)
    try:
        with pdfplumber.open(buffer) as pdf:
            if len(pdf.pages) > MAX_PAGES:
                raise EngineError(413, "TOO_MANY_PAGES", f"Statements are limited to {MAX_PAGES} pages.")
            lines = []
            for i, page in enumerate(pdf.pages, start=1):
                lines.extend(page_lines(page, i))
                page.flush_cache()
            pages = len(pdf.pages)
    except EngineError:
        raise
    except Exception as exc:  # pdfminer raises a zoo of exception types
        raise EngineError(422, "UNREADABLE_PDF", f"The PDF could not be read ({type(exc).__name__}).") from exc
    finally:
        buffer.close()

    if not lines:
        raise EngineError(
            422,
            "NO_TEXT_LAYER",
            "This PDF has no text layer (it looks like a scan). SaldoProof only reads digital statements.",
        )

    stmt = parse_statement(lines, pages)
    rec = reconcile(stmt)
    return build_payload(stmt, rec, unlocked=unlocked, started=started)
