"""European date parsing: DD.MM.YYYY, DD/MM/YYYY, DD-MM-YYYY, YYYY-MM-DD, DD.MM.YY and DD.MM."""

from __future__ import annotations

import re
from datetime import date

_DMY_RE = re.compile(r"^(\d{1,2})[./-](\d{1,2})[./-](\d{4}|\d{2})$")
_ISO_RE = re.compile(r"^(\d{4})-(\d{1,2})-(\d{1,2})$")
_DM_RE = re.compile(r"^(\d{1,2})\.(\d{1,2})\.?$")

# Used to find dates embedded in free text (period lines, headers).
DATE_IN_TEXT_RE = re.compile(r"\b(\d{4}-\d{2}-\d{2}|\d{1,2}[./-]\d{1,2}[./-]\d{2,4})\b")


def _safe(y: int, m: int, d: int) -> date | None:
    try:
        return date(y, m, d)
    except ValueError:
        return None


def parse_date(token: str | None, year_hint: int | None = None) -> date | None:
    if not token:
        return None
    t = token.strip()

    m = _ISO_RE.match(t)
    if m:
        return _safe(int(m.group(1)), int(m.group(2)), int(m.group(3)))

    m = _DMY_RE.match(t)
    if m:
        d, mo, y = int(m.group(1)), int(m.group(2)), m.group(3)
        year = int(y) if len(y) == 4 else 2000 + int(y)
        return _safe(year, mo, d)

    if year_hint is not None:
        m = _DM_RE.match(t)
        if m:
            return _safe(year_hint, int(m.group(2)), int(m.group(1)))

    return None


def find_dates(text: str) -> list[date]:
    out: list[date] = []
    for raw in DATE_IN_TEXT_RE.findall(text):
        d = parse_date(raw)
        if d:
            out.append(d)
    return out
