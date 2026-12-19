"""The SaldoProof Verification Algorithm.

Two independent proofs must both hold for a statement to be *verified*:

1. **Row chain proof** — for every row ``i`` that prints a running balance::

       stated_balance[i-1] + delta[i] == stated_balance[i]

   Each row is checked against the balance *printed* on the row above it, so a
   failure isolates the exact row whose amount (or balance) was misread or
   altered instead of cascading to every row below.

2. **Global reconciliation** — over the whole statement::

       opening_balance + Σ credits − Σ debits == closing_balance

All values are ``Decimal``; the tolerance is strictly less than one cent.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from decimal import Decimal

from .statement import BalanceMention, ParsedStatement, Transaction

TOLERANCE = Decimal("0.01")
ZERO = Decimal("0.00")


@dataclass
class RowCheck:
    index: int
    ok: bool | None  # None = row prints no running balance
    expected: Decimal | None
    stated: Decimal | None
    diff: Decimal | None
    diagnosis: str | None = None
    diagnosis_code: str | None = None


@dataclass
class Reconciliation:
    opening: Decimal | None
    opening_source: str | None
    closing_stated: Decimal | None
    closing_source: str | None
    total_credits: Decimal
    total_debits: Decimal
    credit_count: int
    debit_count: int
    calculated_closing: Decimal | None
    discrepancy: Decimal | None
    row_checks: list[RowCheck]
    verified: bool
    status: str  # verified | discrepancy | unverifiable
    warnings: list[dict] = field(default_factory=list)

    @property
    def rows_verified(self) -> int:
        return sum(1 for r in self.row_checks if r.ok)

    @property
    def rows_failed(self) -> int:
        return sum(1 for r in self.row_checks if r.ok is False)

    @property
    def first_failure(self) -> RowCheck | None:
        return next((r for r in self.row_checks if r.ok is False), None)


def _pick(mentions: list[BalanceMention], which: str, warnings: list[dict]) -> tuple[Decimal | None, str | None]:
    if not mentions:
        return None, None
    values = {m.value for m in mentions}
    chosen = mentions[0] if which == "opening" else mentions[-1]
    if len(values) > 1:
        warnings.append({
            "code": f"CONFLICTING_{which.upper()}",
            "severity": "warning",
            "params": {"count": len(values), "value": str(chosen.value), "page": chosen.page},
            "message": f"The statement prints {len(values)} different {which} balances; "
            f"using {chosen.value} from page {chosen.page}.",
        })
    return chosen.value, f"stated_{chosen.source}"


DIAGNOSES = {
    "SIGN_INVERTED": "Sign inverted: the amount appears in the wrong debit/credit column.",
    "MISSING_AMOUNT": "Amount appears to be missing or double-counted on this row.",
    "TRANSPOSITION": "Difference is divisible by 9 — typical of a transposed digit in the amount or balance.",
    "CHAIN_BREAK": "Printed balance does not follow from the previous balance and this row's amount.",
}


def _diagnose(diff: Decimal, txn: Transaction) -> str:
    cents = abs(int((diff * 100).to_integral_value()))
    if txn.amount != 0 and abs(diff) == abs(txn.amount) * 2:
        return "SIGN_INVERTED"
    if txn.amount != 0 and abs(diff) == abs(txn.amount):
        return "MISSING_AMOUNT"
    if cents and cents % 9 == 0:
        return "TRANSPOSITION"
    return "CHAIN_BREAK"


def reconcile(stmt: ParsedStatement) -> Reconciliation:
    warnings: list[dict] = []
    txns = stmt.transactions

    opening, opening_source = _pick(stmt.opening_mentions, "opening", warnings)
    closing, closing_source = _pick(stmt.closing_mentions, "closing", warnings)

    if opening is None and txns and txns[0].balance is not None:
        opening = txns[0].balance - txns[0].amount
        opening_source = "inferred_first_row"
        warnings.append({
            "code": "OPENING_INFERRED",
            "severity": "info",
            "message": "No opening balance printed; inferred from the first row's running balance.",
        })
    if closing is None and txns and txns[-1].balance is not None:
        closing = txns[-1].balance
        closing_source = "inferred_last_row"
        warnings.append({
            "code": "CLOSING_INFERRED",
            "severity": "info",
            "message": "No closing balance printed; inferred from the last row's running balance.",
        })

    # ---- 1. row chain proof ------------------------------------------
    checks: list[RowCheck] = []
    prev = opening
    for t in txns:
        if t.balance is None:
            checks.append(RowCheck(t.index, None, None, None, None))
            prev = prev + t.amount if prev is not None else None
            continue
        if prev is None:
            checks.append(RowCheck(t.index, None, None, t.balance, None, "No previous balance to chain from.", "NO_PREVIOUS"))
            prev = t.balance
            continue
        expected = prev + t.amount
        diff = t.balance - expected
        ok = abs(diff) < TOLERANCE
        code = None if ok else _diagnose(diff, t)
        checks.append(RowCheck(t.index, ok, expected, t.balance, diff, DIAGNOSES.get(code), code))
        prev = t.balance  # chain from the printed balance to isolate failures

    # ---- 2. global reconciliation ------------------------------------
    total_credits = sum((t.amount for t in txns if t.amount > 0), ZERO)
    total_debits = sum((-t.amount for t in txns if t.amount < 0), ZERO)
    calculated = opening + total_credits - total_debits if opening is not None else None
    discrepancy = calculated - closing if (calculated is not None and closing is not None) else None

    if txns and txns[-1].balance is not None and closing is not None and closing_source != "inferred_last_row":
        if abs(txns[-1].balance - closing) >= TOLERANCE:
            warnings.append({
                "code": "LAST_ROW_VS_CLOSING",
                "severity": "error",
                "params": {"last": str(txns[-1].balance), "closing": str(closing)},
                "message": f"Last running balance {txns[-1].balance} differs from the stated closing balance {closing}.",
            })

    rows_failed = sum(1 for c in checks if c.ok is False)
    if not txns or opening is None or closing is None or discrepancy is None:
        status, verified = "unverifiable", False
    elif rows_failed == 0 and abs(discrepancy) < TOLERANCE:
        status, verified = "verified", True
    else:
        status, verified = "discrepancy", False

    if opening_source == "inferred_first_row" and closing_source == "inferred_last_row" and verified:
        warnings.append({
            "code": "WEAK_PROOF",
            "severity": "warning",
            "message": "Neither opening nor closing balance was printed. The proof rests on the row chain only — "
            "compare the result against your bank's stated balances.",
        })

    return Reconciliation(
        opening=opening,
        opening_source=opening_source,
        closing_stated=closing,
        closing_source=closing_source,
        total_credits=total_credits,
        total_debits=total_debits,
        credit_count=sum(1 for t in txns if t.amount > 0),
        debit_count=sum(1 for t in txns if t.amount < 0),
        calculated_closing=calculated,
        discrepancy=discrepancy,
        row_checks=checks,
        verified=verified,
        status=status,
        warnings=warnings,
    )
