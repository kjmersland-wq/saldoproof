"""Multilingual statement vocabulary (EN, NO, SV, DA, DE, PL, FR, ES, NL, FI).

All entries are normalised with :func:`norm` before matching, so accents and
casing do not matter (``Obciążenia`` == ``obciazenia``).
"""

from __future__ import annotations

import re
import unicodedata

_TRANSLIT = str.maketrans({"ø": "o", "Ø": "o", "æ": "ae", "Æ": "ae", "ł": "l", "Ł": "l", "ß": "ss", "đ": "d"})
_PAREN_RE = re.compile(r"\([^)]*\)")
_CCY_RE = re.compile(r"\b(nok|sek|dkk|eur|pln|chf|gbp|usd|isk|kr|zl)\b")
_PUNCT_RE = re.compile(r"[^a-z0-9 ]+")


def norm(text: str) -> str:
    t = text.translate(_TRANSLIT)
    t = unicodedata.normalize("NFKD", t)
    t = "".join(ch for ch in t if not unicodedata.combining(ch)).lower()
    t = _PAREN_RE.sub(" ", t)
    t = _PUNCT_RE.sub(" ", t)
    t = _CCY_RE.sub(" ", t)
    return " ".join(t.split())


_RAW_COLUMNS: dict[str, list[str]] = {
    "date": [
        "date", "booking date", "transaction date", "posting date", "dato", "bokfort", "bokført",
        "bokføringsdato", "transaksjonsdato", "datum", "bokföringsdag", "bokföringsdatum",
        "transaktionsdag", "transaktionsdatum", "buchungstag", "buchungsdatum", "data",
        "data operacji", "data księgowania", "date opération", "date operation", "päivämäärä",
        "kirjauspäivä", "boekdatum", "boekingsdatum", "datum verrichting", "date comptable", "bogføringsdato", "fecha", "fecha operación", "fecha contable", "f operación",
    ],
    "value_date": [
        "value date", "valuedate", "rentedato", "valør", "valuta", "valutadag", "valutadatum",
        "wertstellung", "valuta datum", "data waluty", "date valeur", "rentedatum", "date de valeur", "arvopäivä", "rentedag", "fecha valor", "f valor",
    ],
    "description": [
        "description", "details", "transaction details", "narrative", "particulars", "beskrivelse",
        "tekst", "forklaring", "transaksjon", "text", "beskrivning", "transaktion", "specifikation",
        "verwendungszweck", "buchungstext", "vorgang", "opis", "opis operacji", "tytuł", "tytul",
        "libellé", "libelle", "omschrijving", "naam omschrijving", "omschrijving verrichting", "mededeling", "communication", "selite", "posteringstekst", "concepto", "descripción", "movimiento",
    ],
    "reference": [
        "reference", "ref", "ref no", "ref nr", "nr ref", "referanse", "arkivref", "arkivreferanse",
        "referens", "verifikation", "verifikationsnummer", "referenz", "numer referencyjny",
        "référence", "referentie", "viite", "kid", "bilag", "bilagsnr", "referencia",
    ],
    "debit": [
        "debit", "debits", "withdrawal", "withdrawals", "paid out", "money out", "out", "debet",
        "ut", "ut av konto", "uttak", "belastning", "uttag", "utbetalning", "soll", "lastschrift",
        "belastungen", "obciążenia", "obciążenie", "wypływ", "wypływy", "débit", "af", "bedrag af", "nosto",
        "hævet", "cargo", "cargos", "debe",
    ],
    "credit": [
        "credit", "credits", "deposit", "deposits", "paid in", "money in", "in", "kredit",
        "inn", "inn på konto", "innskudd", "insättning", "inbetalning", "haben", "gutschrift",
        "gutschriften", "uznania", "uznanie", "wpływ", "wpływy", "crédit", "bij", "bedrag bij", "pano",
        "indsat", "abono", "abonos", "haber",
    ],
    "amount": [
        "amount", "beløp", "belopp", "betrag", "umsatz", "kwota", "kwota operacji", "montant",
        "bedrag", "summa", "beløb", "importe",
    ],
    "balance": [
        "balance", "running balance", "saldo", "kontostand", "saldo po operacji", "solde",
        "stand", "rest", "disponibelt",
    ],
}

COLUMN_VOCAB: dict[str, str] = {}
for kind, words in _RAW_COLUMNS.items():
    for w in words:
        COLUMN_VOCAB.setdefault(norm(w), kind)

NUMERIC_KINDS = {"debit", "credit", "amount", "balance"}
TEXT_KINDS = {"date", "value_date", "description", "reference"}

_OPENING = [
    "opening balance", "balance at start", "start balance", "inngående saldo", "ingående saldo",
    "ingående balans", "startsaldo", "saldo fra forrige", "saldo forrige utskrift", "alter kontostand",
    "anfangssaldo", "alter saldo", "saldo początkowe", "saldo otwarcia", "solde initial",
    "solde précédent", "beginsaldo", "vorig saldo", "oud saldo", "ancien solde", "alkusaldo", "primo saldo", "indgående saldo", "saldo inicial", "saldo anterior",
]
_CLOSING = [
    "closing balance", "balance at end", "end balance", "utgående saldo", "utgående balans",
    "slutsaldo", "neuer kontostand", "endsaldo", "neuer saldo", "saldo końcowe", "saldo zamknięcia",
    "solde final", "nouveau solde", "eindsaldo", "nieuw saldo", "loppusaldo", "ultimo saldo", "udgående saldo", "saldo final",
]

OPENING_KEYS = [norm(k) for k in _OPENING]
CLOSING_KEYS = [norm(k) for k in _CLOSING]

# Lines that carry a balance across pages; never transactions and never the
# statement-level opening/closing balance.
CARRY_KEYS = [norm(k) for k in [
    "brought forward", "carried forward", "overført fra forrige side", "overført til neste side",
    "übertrag", "übertrag auf seite", "übertrag von seite", "przeniesienie", "a reporter",
]]

HOLDER_KEYS = [norm(k) for k in [
    "account holder", "account name", "kontoinnehaver", "kontohaver", "kontohavare",
    "kontoinhaber", "posiadacz rachunku", "posiadacz", "titulaire", "rekeninghouder", "tilinomistaja", "titular",
]]

PERIOD_KEYS = [norm(k) for k in [
    "period", "periode", "statement period", "kontoutskrift for", "zeitraum", "okres", "période",
    "periode", "kausi", "perioden", "periodo",
]]

CURRENCY_KEYS = [norm(k) for k in ["currency", "valuta", "kontovaluta", "währung", "waluta", "devise", "valuutta", "divisa", "moneda"]]
