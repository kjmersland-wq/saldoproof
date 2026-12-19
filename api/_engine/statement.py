"""Geometric statement parser.

1. Locate the ledger header line on each page and turn each recognised label
   into a column anchored at its coordinates (left edge for text columns,
   right edge for right-aligned numeric columns).
2. Assign every segment below the header to the nearest column anchor.
3. Build transactions from dated lines, fold wrapped description lines into
   the transaction above, and read statement metadata (balances, IBAN,
   currency, period) from summary blocks anywhere in the document.
"""

from __future__ import annotations

import re
from collections import Counter
from dataclasses import dataclass, field
from datetime import date
from decimal import Decimal

from .amounts import decimal_style, parse_amount
from .dates import find_dates, parse_date
from .layout import Line, Segment
from .vocabulary import (
    CARRY_KEYS,
    CLOSING_KEYS,
    COLUMN_VOCAB,
    CURRENCY_KEYS,
    HOLDER_KEYS,
    NUMERIC_KINDS,
    OPENING_KEYS,
    PERIOD_KEYS,
    norm,
)

# A segment further than this (pt) from every column anchor is not table data.
MAX_ANCHOR_DISTANCE = 48.0
# Continuation lines must sit within this many line-heights of the row above.
CONTINUATION_GAP = 1.9

ISO_CURRENCIES = ("NOK", "SEK", "DKK", "EUR", "PLN", "CHF", "GBP", "USD", "ISK", "CZK", "HUF")
_CCY_TOKEN_RE = re.compile(r"\b(" + "|".join(ISO_CURRENCIES) + r")\b")

IBAN_LENGTHS = {
    "NO": 15, "SE": 24, "DK": 18, "FI": 18, "IS": 26, "DE": 22, "AT": 20, "CH": 21, "PL": 28,
    "FR": 27, "NL": 18, "BE": 16, "ES": 24, "IT": 27, "GB": 22, "IE": 22, "LU": 20, "PT": 25,
    "EE": 20, "LV": 21, "LT": 20, "CZ": 24, "SK": 24, "HU": 28,
}
IBAN_CURRENCY = {
    "NO": "NOK", "SE": "SEK", "DK": "DKK", "PL": "PLN", "CH": "CHF", "GB": "GBP", "IS": "ISK",
    "CZ": "CZK", "HU": "HUF",
}
EURO_COUNTRIES = {"FI", "DE", "AT", "FR", "NL", "BE", "ES", "IT", "IE", "LU", "PT", "EE", "LV", "LT", "SK"}
_IBAN_CANDIDATE_RE = re.compile(r"\b([A-Z]{2}\d{2}(?: ?[A-Z0-9]){10,32})")


@dataclass
class Column:
    kind: str
    label: str
    x0: float
    x1: float

    @property
    def numeric(self) -> bool:
        return self.kind in NUMERIC_KINDS

    def distance(self, seg: Segment) -> float:
        # Numbers are right-aligned under their header; text is left-aligned.
        if self.numeric:
            return abs(seg.x1 - self.x1)
        return abs(seg.x0 - self.x0)


@dataclass
class RawRow:
    page: int
    top: float
    bottom: float
    line_height: float
    cells: dict[str, list[str]] = field(default_factory=dict)

    def text(self, kind: str) -> str:
        return " ".join(self.cells.get(kind, [])).strip()


@dataclass
class Transaction:
    index: int
    page: int
    date: date
    value_date: date | None
    description: str
    reference: str
    debit: Decimal | None
    credit: Decimal | None
    amount: Decimal  # signed delta applied to the balance
    balance: Decimal | None
    y: float


@dataclass
class BalanceMention:
    value: Decimal
    page: int
    source: str  # "summary" | "ledger_row"
    text: str


@dataclass
class ParsedStatement:
    transactions: list[Transaction]
    columns: list[Column]
    opening_mentions: list[BalanceMention]
    closing_mentions: list[BalanceMention]
    iban: str | None
    iban_valid: bool | None
    currency: str | None
    currency_source: str | None
    account_holder: str | None
    period_start: date | None
    period_end: date | None
    decimal_style: str | None
    date_format: str | None
    pages: int
    warnings: list[dict]
    header_found: bool


# ---------------------------------------------------------------- helpers


def classify_header_segment(seg: Segment) -> str | None:
    return COLUMN_VOCAB.get(norm(seg.text))


def detect_header(line: Line) -> list[Column] | None:
    cols: list[Column] = []
    seen: set[str] = set()
    for seg in line.segments:
        kind = classify_header_segment(seg)
        if kind is None or kind in seen:
            continue
        seen.add(kind)
        cols.append(Column(kind, seg.text, seg.x0, seg.x1))
    has_money = bool(seen & {"debit", "credit", "amount"}) or "balance" in seen
    if len(cols) >= 3 and "date" in seen and has_money:
        return sorted(cols, key=lambda c: c.x0)
    return None


def assign(seg: Segment, columns: list[Column]) -> Column | None:
    best = min(columns, key=lambda c: c.distance(seg))
    if best.distance(seg) <= MAX_ANCHOR_DISTANCE:
        return best
    # Fallback: left-aligned text that overflows — use the column that spans the segment start.
    text_cols = [c for c in columns if not c.numeric and c.x0 <= seg.x0 + 2]
    if text_cols and parse_amount(seg.text) is None:
        return max(text_cols, key=lambda c: c.x0)
    return None


def _contains_key(text: str, keys: list[str]) -> str | None:
    n = norm(text)
    for k in keys:
        if re.search(rf"(?<![a-z0-9]){re.escape(k)}(?![a-z0-9])", n):
            return k
    return None


def _amount_after_label(line: Line, key_seg_index: int) -> Decimal | None:
    seg = line.segments[key_seg_index]
    # Same-segment value, e.g. "Inngående saldo: 152 340,00"
    for part in reversed(re.split(r"[:=]", seg.text)):
        words = part.strip().split(" ")
        for n in range(min(len(words), 5), 0, -1):
            v = parse_amount(" ".join(words[-n:]))
            if v is not None:
                return v
    for nxt in line.segments[key_seg_index + 1 :]:
        v = parse_amount(nxt.text)
        if v is not None:
            return v
    return None


def iban_checksum_ok(iban: str) -> bool:
    s = iban[4:] + iban[:4]
    digits = "".join(str(int(ch, 36)) for ch in s)
    return int(digits) % 97 == 1


def find_iban(text: str) -> tuple[str | None, bool | None]:
    for m in _IBAN_CANDIDATE_RE.finditer(text):
        compact = m.group(1).replace(" ", "")
        country = compact[:2]
        length = IBAN_LENGTHS.get(country)
        candidates = [compact[:length]] if length and len(compact) >= length else []
        if not length:
            candidates = [compact[:n] for n in range(len(compact), 14, -1)]
        for cand in candidates:
            if iban_checksum_ok(cand):
                return cand, True
        if candidates:
            return candidates[0], False
    return None, None


def _date_format(token: str) -> str | None:
    t = token.strip()
    if re.match(r"^\d{4}-\d{1,2}-\d{1,2}$", t):
        return "YYYY-MM-DD"
    m = re.match(r"^\d{1,2}([./-])\d{1,2}\1(\d{2,4})$", t)
    if m:
        sep = m.group(1)
        return f"DD{sep}MM{sep}{'YYYY' if len(m.group(2)) == 4 else 'YY'}"
    if re.match(r"^\d{1,2}\.\d{1,2}\.?$", t):
        return "DD.MM"
    return None


# ---------------------------------------------------------------- parser


def parse_statement(lines: list[Line], pages: int) -> ParsedStatement:
    warnings: list[dict] = []
    all_text = "\n".join(" ".join(s.text for s in ln.segments) for ln in lines)

    # ---- metadata -----------------------------------------------------
    iban, iban_valid = find_iban(all_text)
    if iban and iban_valid is False:
        warnings.append({
            "code": "IBAN_CHECKSUM",
            "severity": "warning",
            "params": {"iban": iban},
            "message": f"IBAN {iban} failed the ISO 13616 mod-97 checksum.",
        })

    holder = None
    period_start = period_end = None
    currency = None
    currency_source = None
    opening: list[BalanceMention] = []
    closing: list[BalanceMention] = []

    for ln in lines:
        for i, seg in enumerate(ln.segments):
            if holder is None and _contains_key(seg.text, HOLDER_KEYS):
                after = seg.text.split(":", 1)[1].strip() if ":" in seg.text else ""
                if not after and i + 1 < len(ln.segments):
                    after = ln.segments[i + 1].text.strip()
                holder = after or None
            if currency is None and _contains_key(seg.text, CURRENCY_KEYS):
                m = _CCY_TOKEN_RE.search(" ".join(s.text for s in ln.segments[i:]))
                if m:
                    currency, currency_source = m.group(1), "stated"
        if period_start is None and _contains_key(ln.text, PERIOD_KEYS):
            ds = find_dates(ln.text)
            if len(ds) >= 2:
                period_start, period_end = min(ds), max(ds)

        if _contains_key(ln.text, CARRY_KEYS):
            continue
        for i, seg in enumerate(ln.segments):
            for keys, bucket in ((OPENING_KEYS, opening), (CLOSING_KEYS, closing)):
                if _contains_key(seg.text, keys):
                    v = _amount_after_label(ln, i)
                    if v is not None:
                        bucket.append(BalanceMention(v, ln.page, "summary", ln.text))

    year_hint = period_start.year if period_start else None
    if year_hint is None:
        ds = find_dates(all_text)
        year_hint = ds[0].year if ds else None

    # ---- ledger table -------------------------------------------------
    columns: list[Column] | None = None
    header_found = False
    rows: list[RawRow] = []
    last_row: RawRow | None = None
    styles: Counter[str] = Counter()
    date_formats: Counter[str] = Counter()

    current_page = 0
    page_has_header = False
    for ln in lines:
        if ln.page != current_page:
            current_page = ln.page
            page_has_header = False
            last_row = None

        hdr = detect_header(ln)
        if hdr:
            columns = hdr
            header_found = True
            page_has_header = True
            last_row = None
            continue
        if columns is None:
            continue
        if not page_has_header and ln.page > 1:
            # Pages without a repeated header reuse the last known grid.
            page_has_header = True

        cells: dict[str, list[str]] = {}
        stray = 0
        for seg in ln.segments:
            col = assign(seg, columns)
            if col is None:
                stray += 1
                continue
            cells.setdefault(col.kind, []).append(seg.text)

        date_txt = " ".join(cells.get("date", []))
        d = parse_date(date_txt, year_hint)
        money = {k: v for k, v in cells.items() if k in NUMERIC_KINDS}

        if d is None and _contains_key(ln.text, CARRY_KEYS):
            last_row = None  # page carry line: balance only, never a transaction
            continue

        if d is not None:
            row = RawRow(ln.page, ln.top, ln.bottom, ln.height, cells)
            rows.append(row)
            last_row = row
            fmt = _date_format(date_txt)
            if fmt:
                date_formats[fmt] += 1
            for vals in money.values():
                for v in vals:
                    st = decimal_style(v)
                    if st:
                        styles[st] += 1
            continue

        # Continuation of a wrapped description?
        if (
            last_row is not None
            and not money
            and ln.page == last_row.page
            and (ln.top - last_row.bottom) <= last_row.line_height * CONTINUATION_GAP
            and set(cells) <= {"description", "reference", "value_date"}
            and cells
        ):
            for k, v in cells.items():
                last_row.cells.setdefault(k, []).extend(v)
            last_row.bottom = ln.bottom
            continue
        last_row = None

    if not header_found:
        warnings.append({
            "code": "NO_LEDGER_HEADER",
            "severity": "error",
            "message": "Could not locate a ledger header (Date / Description / Debit / Credit / Balance). "
            "The PDF may be a scanned image or use an unsupported layout.",
        })

    # ---- rows -> transactions ----------------------------------------
    txns: list[Transaction] = []
    kinds = {c.kind for c in (columns or [])}
    for row in rows:
        debit = _single_amount(row, "debit", warnings)
        credit = _single_amount(row, "credit", warnings)
        signed = _single_amount(row, "amount", warnings)
        balance = _single_amount(row, "balance", warnings)
        desc = row.text("description")
        d = parse_date(row.text("date"), year_hint)
        assert d is not None

        if debit is None and credit is None and signed is None:
            # Balance-only dated line: opening / closing row inside the ledger.
            if balance is not None:
                if _contains_key(desc, OPENING_KEYS):
                    opening.append(BalanceMention(balance, row.page, "ledger_row", desc))
                    continue
                if _contains_key(desc, CLOSING_KEYS):
                    closing.append(BalanceMention(balance, row.page, "ledger_row", desc))
                    continue
            warnings.append({
                "code": "ROW_WITHOUT_AMOUNT",
                "severity": "info",
                "params": {"page": row.page, "text": desc[:60]},
                "message": f"Skipped dated line without an amount on page {row.page}: '{desc[:60]}'.",
            })
            continue

        if signed is not None and "amount" in kinds:
            delta = signed
            debit = -signed if signed < 0 else None
            credit = signed if signed > 0 else None
        else:
            debit = abs(debit) if debit is not None else None
            credit = abs(credit) if credit is not None else None
            delta = (credit or Decimal(0)) - (debit or Decimal(0))
            if debit is not None and credit is not None:
                warnings.append({
                    "code": "DEBIT_AND_CREDIT",
                    "severity": "warning",
                    "params": {"page": row.page},
                    "message": f"Row on page {row.page} has both a debit and a credit value; netted.",
                })

        txns.append(
            Transaction(
                index=len(txns) + 1,
                page=row.page,
                date=d,
                value_date=parse_date(row.text("value_date"), year_hint),
                description=desc,
                reference=row.text("reference"),
                debit=debit,
                credit=credit,
                amount=delta,
                balance=balance,
                y=row.top,
            )
        )

    # ---- currency fallback -------------------------------------------
    if currency is None and columns:
        hdr_codes = [m.group(1) for c in columns for m in [_CCY_TOKEN_RE.search(c.label)] if m]
        if hdr_codes:
            currency, currency_source = hdr_codes[0], "column_header"
    if currency is None and iban:
        cc = iban[:2]
        currency = IBAN_CURRENCY.get(cc) or ("EUR" if cc in EURO_COUNTRIES else None)
        currency_source = "iban_country" if currency else None
    if currency is None:
        counts = Counter(_CCY_TOKEN_RE.findall(all_text))
        if counts:
            currency, currency_source = counts.most_common(1)[0][0], "most_frequent"

    if period_start is None and txns:
        period_start, period_end = min(t.date for t in txns), max(t.date for t in txns)

    return ParsedStatement(
        transactions=txns,
        columns=columns or [],
        opening_mentions=opening,
        closing_mentions=closing,
        iban=iban,
        iban_valid=iban_valid,
        currency=currency,
        currency_source=currency_source,
        account_holder=holder,
        period_start=period_start,
        period_end=period_end,
        decimal_style=styles.most_common(1)[0][0] if styles else None,
        date_format=date_formats.most_common(1)[0][0] if date_formats else None,
        pages=pages,
        warnings=warnings,
        header_found=header_found,
    )


def _single_amount(row: RawRow, kind: str, warnings: list[dict]) -> Decimal | None:
    vals = row.cells.get(kind)
    if not vals:
        return None
    parsed = [parse_amount(v) for v in vals]
    good = [p for p in parsed if p is not None]
    if not good:
        joined = parse_amount(" ".join(vals))
        if joined is not None:
            return joined
        warnings.append({
            "code": "UNPARSEABLE_AMOUNT",
            "severity": "warning",
            "params": {"page": row.page, "text": " ".join(vals)[:40]},
            "message": f"Could not read {kind} value '{' '.join(vals)}' on page {row.page}.",
        })
        return None
    if len(good) > 1:
        warnings.append({
            "code": "MULTIPLE_VALUES",
            "severity": "warning",
            "params": {"page": row.page},
            "message": f"Several {kind} values on one row (page {row.page}); using the last.",
        })
    return good[-1]
