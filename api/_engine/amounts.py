"""Strict parsing of monetary amounts as printed on European bank statements.

Every amount on a statement carries exactly two decimals. We exploit that to
tell amounts apart from reference numbers, account numbers and dates, and to
decide which separator is the decimal mark:

    1 250,50     1.250,50     1250,50      (European)
    1,250.50     1250.50                   (Anglo)
    -1.250,50    1.250,50-    (1.250,50)   1 250,50 CR / DR   −1 250,50

All arithmetic downstream uses ``decimal.Decimal`` — never floats.
"""

from __future__ import annotations

import re
from decimal import Decimal, InvalidOperation

CENT = Decimal("0.01")

# Whitespace variants used as thousands separators (space, NBSP, thin, narrow NBSP).
_SPACES = "\u0020\u00a0\u2009\u202f\u2007"
_MINUS_CHARS = "-\u2212\u2013\u2012"  # hyphen, minus sign, en dash, figure dash

_CURRENCY_RE = re.compile(
    r"(?i)\b(?:NOK|SEK|DKK|EUR|PLN|CHF|GBP|USD|ISK|CZK|HUF|kr\.?|zł|zl)\b|[€£$]|zł"
)

# Body of a number: digits with optional grouping, then a decimal mark + 2 digits.
_BODY_RE = re.compile(
    r"^(?P<int>\d{1,3}(?P<sep>[ .,'])\d{3}(?:(?P=sep)\d{3})*|\d+)(?P<dec>[.,])(?P<frac>\d{2})$"
)


_CRDR_RE = re.compile(r"(?i)(?<=[\d\s])(CR|DR)$")


def _normalise(token: str) -> str:
    t = token.strip()
    for ch in _SPACES:
        t = t.replace(ch, " ")
    for ch in _MINUS_CHARS:
        t = t.replace(ch, "-")
    t = _CURRENCY_RE.sub("", t)
    return " ".join(t.split())


def parse_amount(token: str | None) -> Decimal | None:
    """Return the signed Decimal value of ``token`` or ``None`` if it is not an amount.

    The parser is intentionally strict: a token must end in a decimal mark
    followed by exactly two digits, and thousands grouping (if present) must be
    regular. This prevents references like ``7012 34 56789`` or dates like
    ``01.10.2026`` from ever being read as money.
    """
    if not token:
        return None
    t = _normalise(token)
    if not t:
        return None

    negative = False

    # Suffix indicators: CR / DR / trailing sign.
    marker = _CRDR_RE.search(t)
    if marker:
        negative = marker.group(1).upper() == "DR"
        t = t[: marker.start()].rstrip()

    if t.startswith("(") and t.endswith(")"):
        negative = True
        t = t[1:-1].strip()

    if t.endswith("-"):
        negative = True
        t = t[:-1].rstrip()
    elif t.endswith("+"):
        t = t[:-1].rstrip()

    if t.startswith("-"):
        negative = not negative
        t = t[1:].lstrip()
    elif t.startswith("+"):
        t = t[1:].lstrip()

    m = _BODY_RE.match(t)
    if not m:
        return None

    sep = m.group("sep")
    dec = m.group("dec")
    if sep and sep == dec:
        # e.g. "1.250.50" — grouping and decimal mark cannot be the same character.
        return None

    integer = m.group("int")
    if sep:
        integer = integer.replace(sep, "")
    try:
        value = Decimal(f"{integer}.{m.group('frac')}")
    except InvalidOperation:  # pragma: no cover - regex guarantees digits
        return None
    return -value if negative else value


def is_amount(token: str | None) -> bool:
    return parse_amount(token) is not None


def decimal_style(token: str) -> str | None:
    """Return ``"comma"`` or ``"dot"`` for the decimal mark used in ``token``."""
    t = _normalise(token).rstrip("+-").strip("()")
    m = _BODY_RE.match(t.lstrip("+-").strip())
    if not m:
        return None
    return "comma" if m.group("dec") == "," else "dot"


def fmt(value: Decimal | None) -> str | None:
    """Canonical machine representation: plain string, two decimals, dot mark."""
    if value is None:
        return None
    return str(value.quantize(CENT))
