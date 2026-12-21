#!/usr/bin/env python3
"""Generate realistic (fictional) European bank statement PDFs for SaldoProof.

Four layouts exercise different parsing paths of the engine:

  nok  Norwegian  DD.MM.YYYY  separate Ut/Inn columns  "1 250,50"   page carry lines
  sek  Swedish    YYYY-MM-DD  one signed Belopp column "-1 250,50"
  eur  German     DD.MM.YYYY  signed Betrag, trailing sign "1.250,50-"  value-date column
  dkk  Danish     DD.MM.YYYY  one signed Beløb column "-1.250,50"   value-date column
  pln  Polish     DD/MM/YYYY  Obciążenia/Uznania columns, Polish diacritics

plus ``nok-tampered``: the NOK statement with one amount altered by a digit
transposition, which the engine must pinpoint to the exact row, and
``nok-2026-11`` / ``nok-2026-12``: the same account's following months, whose
opening balances carry over from the previous closing balance (chain proof demo).

All banks, companies and account numbers are invented. IBANs carry valid
ISO 13616 check digits so the engine's checksum validation can be shown.

Usage:
    python samples/generate_sample.py                # writes public/samples/*.pdf
    python samples/generate_sample.py --out /tmp/x   # custom output directory

Requires: reportlab (see requirements-dev.txt)
"""

from __future__ import annotations

import argparse
import io
import json
import os
import random
from dataclasses import dataclass, field
from datetime import date, timedelta
from typing import Callable

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas

PAGE_W, PAGE_H = A4
MARGIN = 40
ROW_H = 12.5
INK = HexColor("#111827")
MUTED = HexColor("#6B7280")
RULE = HexColor("#D1D5DB")
BAND = HexColor("#F3F4F6")

# ----------------------------------------------------------------- fonts


def _register_fonts() -> tuple[str, str]:
    candidates = [
        ("/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
         "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"),
        ("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
         "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"),
        ("/Library/Fonts/Arial Unicode.ttf", "/Library/Fonts/Arial Unicode.ttf"),
        ("C:/Windows/Fonts/arial.ttf", "C:/Windows/Fonts/arialbd.ttf"),
    ]
    for regular, bold in candidates:
        if os.path.exists(regular) and os.path.exists(bold):
            pdfmetrics.registerFont(TTFont("SP-Regular", regular))
            pdfmetrics.registerFont(TTFont("SP-Bold", bold))
            return "SP-Regular", "SP-Bold"
    return "Helvetica", "Helvetica-Bold"  # Polish diacritics may not render


FONT, FONT_BOLD = _register_fonts()

# ----------------------------------------------------------------- formats


def group(cents: int, thousands: str, decimal: str) -> str:
    whole, frac = divmod(abs(cents), 100)
    s = f"{whole:,}".replace(",", thousands)
    return f"{s}{decimal}{frac:02d}"


def fmt_space(cents: int) -> str:
    return ("-" if cents < 0 else "") + group(cents, " ", ",")


def fmt_dot_trailing(cents: int) -> str:
    return group(cents, ".", ",") + ("-" if cents < 0 else "+")


def fmt_dot(cents: int) -> str:
    return ("-" if cents < 0 else "") + group(cents, ".", ",")


def iban(country: str, bban: str) -> str:
    def to_digits(s: str) -> str:
        return "".join(str(int(c, 36)) for c in s)

    check = 98 - int(to_digits(bban + country + "00")) % 97
    raw = f"{country}{check:02d}{bban}"
    return " ".join(raw[i : i + 4] for i in range(0, len(raw), 4))


# ----------------------------------------------------------------- model


@dataclass
class Txn:
    date: date
    text: str
    ref: str
    cents: int  # signed: negative = money out
    detail: str | None = None  # continuation line (wrapped description)
    value_date: date | None = None
    balance: int = 0


@dataclass
class Col:
    key: str  # date | value_date | text | ref | out | in | amount | balance
    label: str
    x: float  # left edge for text columns, right edge for numbers
    right: bool = False


@dataclass
class Layout:
    code: str
    currency: str
    bank: str
    bank_lines: list[str]
    title: str
    page_word: str  # "Side {n} av {m}"
    holder_label: str
    holder: str
    org_line: str
    iban_label: str
    iban: str
    bic: str
    currency_label: str
    period_label: str
    summary: dict[str, str]  # opening, in, out, closing labels
    columns: list[Col]
    date_fmt: Callable[[date], str]
    money: Callable[[int], str]
    signed_column: bool
    opening_cents: int
    carry: tuple[str, str] | None = None  # (to next page, from previous page)
    closing_row_label: str | None = None
    opening_row_label: str | None = None
    txns: list[Txn] = field(default_factory=list)


# ----------------------------------------------------------------- data


def _days(start: date, n: int, rng: random.Random, span: int = 30) -> list[date]:
    return sorted(start + timedelta(days=rng.randint(0, span)) for _ in range(n))


def build_nok(rng: random.Random, start: date = date(2026, 10, 1), span: int = 30, month: str = "oktober") -> list[Txn]:
    customers = ["Havbris Eiendom AS", "Lysaker Tannklinikk AS", "Solberg & Dahl Advokatfirma DA",
                 "Kystverket Drift AS", "Bjørkly Barnehage SA", "Trondheim Bilsenter AS", "Fjellstue Hotell AS"]
    cards = [("Kortkjøp Clas Ohlson Oslo City", None), ("Kortkjøp Elkjøp Lørenskog", None),
             ("Kortkjøp Circle K Sandvika", None), ("Kortkjøp Lufthansa LH1234", "EUR 245,00  Kurs 11,7420"),
             ("Kortkjøp IKEA Göteborg", "SEK 3 249,00  Kurs 1,0184"), ("Kortkjøp Adobe Systems", "USD 79,99  Kurs 10,8830"),
             ("Kortkjøp Microsoft 365 Business", "EUR 112,40  Kurs 11,7395")]
    out: list[Txn] = []
    dates = _days(start, 62, rng, span)
    inv = 10240
    for i, d in enumerate(dates):
        r = rng.random()
        ref = f"{rng.randint(10**9, 10**10 - 1)}"
        if i in (14, 44):
            out.append(Txn(d, f"Lønn {month}" if i == 44 else "Lønn forskudd", ref, -rng.randint(18_000_00, 42_000_00),
                           "Utbetaling til 9 ansatte"))
        elif i == 20:
            out.append(Txn(d, "Skatteetaten forskuddstrekk", ref, -96_812_00, "KID 7012345678901"))
        elif i == 21:
            out.append(Txn(d, "Skatteetaten arbeidsgiveravgift", ref, -38_406_00, "Termin 5 2026"))
        elif i == 33:
            out.append(Txn(d, "Husleie Q4 Storgata 12", ref, -64_500_00))
        elif r < 0.38:
            inv += rng.randint(1, 3)
            out.append(Txn(d, f"Innbetaling faktura {inv}", ref, rng.randint(4_500_00, 125_000_00), rng.choice(customers)))
        elif r < 0.62:
            text, detail = rng.choice(cards)
            out.append(Txn(d, text, ref, -rng.randint(149_00, 9_800_00), detail))
        elif r < 0.75:
            text = rng.choice(["AvtaleGiro Telenor Norge AS", "AvtaleGiro Hafslund Strøm", "eFaktura Tripletex AS",
                               "eFaktura Fiken AS", "AvtaleGiro If Skadeforsikring"])
            out.append(Txn(d, text, ref, -rng.randint(390_00, 14_900_00)))
        elif r < 0.85:
            out.append(Txn(d, "Vipps bedrift utbetaling", ref, rng.randint(980_00, 18_400_00), "Vippsnr 512345"))
        elif r < 0.93:
            out.append(Txn(d, "Overføring sparekonto", ref, rng.choice([-1, 1]) * rng.randint(10_000_00, 50_000_00)))
        else:
            out.append(Txn(d, "Gebyr kontohold", ref, -rng.randint(45_00, 250_00)))
        out[-1].value_date = d + timedelta(days=rng.choice([0, 0, 0, 1]))
    return out


def build_sek(rng: random.Random) -> list[Txn]:
    pool = [
        ("Inbetalning faktura {n}", (6_000_00, 98_000_00), 1, ["Lindqvist Fastigheter AB", "Malmö Bygghandel AB", "Uppsala Kommun"]),
        ("Kortköp Bauhaus Sisjön", (350_00, 12_000_00), -1, None),
        ("Kortköp Biltema Bäckebol", (120_00, 4_500_00), -1, None),
        ("Bankgiro Fortnox AB", (499_00, 2_490_00), -1, None),
        ("Swish företag", (250_00, 9_000_00), 1, None),
        ("Leverantörsbetalning Ahlsell AB", (8_000_00, 64_000_00), -1, None),
        ("Kortköp Shell Kungälv", (450_00, 2_100_00), -1, None),
        ("Kortköp Hilti Svenska AB", (1_200_00, 18_000_00), -1, ["EUR 412,00  Kurs 11,4210"]),
    ]
    out = []
    n = 6100
    for d in _days(date(2026, 10, 1), 36, rng):
        text, (lo, hi), sign, details = rng.choice(pool)
        n += 1
        detail = rng.choice(details) if details else None
        out.append(Txn(d, text.format(n=n), f"{rng.randint(10**6, 10**7 - 1)}", sign * rng.randint(lo, hi), detail))
    out.insert(18, Txn(out[17].date, "Skatteverket skattekonto", "16 5560123456", -84_230_00, "OCR 165560123456"))
    out.insert(30, Txn(out[29].date, "Löner oktober", "LON2610", -152_800_00, "11 anställda"))
    return out


def build_eur(rng: random.Random) -> list[Txn]:
    pool = [
        ("Gutschrift Rechnung RE-2026-{n}", (2_400_00, 48_000_00), 1, ["Kunde: Hoffmann Maschinenbau KG", "Kunde: Stadtwerke Bonn GmbH", "Kunde: Weber Logistik AG"]),
        ("SEPA-Lastschrift Telekom Deutschland", (89_90, 349_90), -1, None),
        ("SEPA-Überweisung Lieferant Würth", (1_200_00, 22_000_00), -1, ["Rg. 88231 vom 02.10.2026"]),
        ("Kartenzahlung Lufthansa", (380_00, 2_400_00), -1, ["NOK 4.800,00  Kurs 0,0852"]),
        ("Dauerauftrag Miete Lager Köln", (4_250_00, 4_250_00), -1, None),
        ("SEPA-Lastschrift DATEV eG", (129_00, 890_00), -1, None),
        ("Kartenzahlung Bahn BC", (49_00, 420_00), -1, None),
    ]
    out = []
    n = 1180
    for d in _days(date(2026, 10, 1), 40, rng):
        text, (lo, hi), sign, details = rng.choice(pool)
        n += 1
        out.append(Txn(d, text.format(n=n), f"{rng.randint(10**7, 10**8 - 1)}", sign * rng.randint(lo, hi),
                       rng.choice(details) if details else None))
        out[-1].value_date = d + timedelta(days=rng.choice([0, 0, 1, 2]))
    out.insert(25, Txn(out[24].date, "Finanzamt Köln-Altstadt USt-VZ 09/26", "FA2609", -18_420_37, "St.-Nr. 214/5678/1234",
                       out[24].date))
    return out


def build_pln(rng: random.Random) -> list[Txn]:
    pool = [
        ("Przelew przychodzący FV/{n}/2026", (3_000_00, 56_000_00), 1, ["Od: Ogrody Mazowsze Sp. z o.o.", "Od: Hotel Wawel S.A.", "Od: Gmina Łomianki"]),
        ("Płatność kartą Castorama Kraków", (150_00, 6_800_00), -1, None),
        ("Płatność kartą Orlen Stacja 412", (210_00, 1_400_00), -1, None),
        ("Przelew wychodzący Hurtownia Zieleń", (2_100_00, 28_000_00), -1, None),
        ("Opłata za prowadzenie rachunku", (29_00, 29_00), -1, None),
        ("Płatność kartą Allegro", (80_00, 3_200_00), -1, ["EUR 120,00  Kurs 4,3110"]),
        ("BLIK przelew na telefon", (100_00, 2_000_00), 1, None),
    ]
    out = []
    n = 300
    for d in _days(date(2026, 10, 1), 34, rng):
        text, (lo, hi), sign, details = rng.choice(pool)
        n += 1
        out.append(Txn(d, text.format(n=n), f"{rng.randint(10**9, 10**10 - 1)}", sign * rng.randint(lo, hi),
                       rng.choice(details) if details else None))
    out.insert(12, Txn(out[11].date, "ZUS składki 10/2026", "ZUS1026", -7_382_41, "Ubezpieczenia społeczne"))
    out.insert(20, Txn(out[19].date, "Urząd Skarbowy VAT-7", "US1026", -12_904_00))
    return out


def build_dkk(rng: random.Random) -> list[Txn]:
    pool = [
        ("Indbetaling faktura {n}", (5_500_00, 86_000_00), 1, ["Fra: Aarhus Kommune", "Fra: Nordhavn Ejendomme A/S", "Fra: Vestergaard Tandklinik ApS"]),
        ("Dankort-køb Bauhaus Valby", (240_00, 6_400_00), -1, None),
        ("Betalingsservice TDC Erhverv", (399_00, 1_890_00), -1, None),
        ("Betalingsservice Ørsted Salg & Service", (1_200_00, 6_800_00), -1, None),
        ("MobilePay Erhverv udbetaling", (300_00, 8_500_00), 1, ["MobilePay-nr. 74120"]),
        ("Overførsel e-conomic abonnement", (299_00, 1_199_00), -1, None),
        ("Visa-køb SAS Scandinavian Airlines", (1_100_00, 7_900_00), -1, ["NOK 4.250,00  Kurs 0,6438"]),
        ("Leverandørbetaling Sanistål A/S", (3_400_00, 41_000_00), -1, None),
    ]
    out = []
    n = 2200
    for d in _days(date(2026, 10, 1), 33, rng):
        text, (lo, hi), sign, details = rng.choice(pool)
        n += 1
        out.append(Txn(d, text.format(n=n), f"{rng.randint(10**5, 10**6 - 1)}", sign * rng.randint(lo, hi),
                       rng.choice(details) if details else None))
        out[-1].value_date = d
    out.insert(14, Txn(out[13].date, "Skattestyrelsen A-skat og AM-bidrag", "SKAT1026", -61_480_00, "Periode 10/2026", out[13].date))
    out.insert(26, Txn(out[25].date, "Lønoverførsel oktober", "LON1026", -128_350_00, "7 medarbejdere", out[25].date))
    return out


def d_dot(d: date) -> str:
    return d.strftime("%d.%m.%Y")


def d_iso(d: date) -> str:
    return d.isoformat()


def d_slash(d: date) -> str:
    return d.strftime("%d/%m/%Y")


def layouts() -> dict[str, Layout]:
    rng = random.Random(20261031)
    nok = Layout(
        code="nok", currency="NOK", bank="Fjordvik Sparebank",
        bank_lines=["Strandgaten 18, 5013 Bergen", "Org.nr. 937 412 556  ·  fjordvik-sparebank.example"],
        title="Kontoutskrift", page_word="Side {n} av {m}", holder_label="Kontoinnehaver",
        holder="Nordlys Regnskap AS", org_line="Org.nr. 921 334 870  ·  Bryggen 4, 5003 Bergen",
        iban_label="IBAN", iban=iban("NO", "86011117947"), bic="FJVKNOB1", currency_label="Valuta",
        period_label="Periode", summary={"opening": "Inngående saldo", "in": "Sum inn på konto",
                                         "out": "Sum ut av konto", "closing": "Utgående saldo"},
        columns=[Col("date", "Dato", MARGIN), Col("text", "Forklaring", MARGIN + 58),
                 Col("value_date", "Rentedato", 268), Col("ref", "Arkivref.", 318),
                 Col("out", "Ut av konto", 448, True), Col("in", "Inn på konto", 504, True),
                 Col("balance", "Saldo", PAGE_W - MARGIN, True)],
        date_fmt=d_dot, money=fmt_space, signed_column=False, opening_cents=284_512_40,
        carry=("Overført til neste side", "Overført fra forrige side"),
        closing_row_label="Utgående saldo",
    )
    nok.txns = build_nok(rng)

    sek = Layout(
        code="sek", currency="SEK", bank="Kattegatt Bank AB",
        bank_lines=["Södra Hamngatan 37, 411 06 Göteborg", "Org.nr 556901-2231  ·  kattegattbank.example"],
        title="Kontoutdrag", page_word="Sida {n} av {m}", holder_label="Kontohavare",
        holder="Ekholm Bygg & Montage AB", org_line="Org.nr 559210-4471  ·  Verkstadsgatan 9, 442 31 Kungälv",
        iban_label="IBAN", iban=iban("SE", "50000000058398257466"), bic="KATTSESS", currency_label="Valuta",
        period_label="Period", summary={"opening": "Ingående saldo", "in": "Summa insättningar",
                                        "out": "Summa uttag", "closing": "Utgående saldo"},
        columns=[Col("date", "Bokföringsdag", MARGIN), Col("text", "Text", MARGIN + 82),
                 Col("ref", "Referens", 330), Col("amount", "Belopp", 470, True),
                 Col("balance", "Saldo", PAGE_W - MARGIN, True)],
        date_fmt=d_iso, money=fmt_space, signed_column=True, opening_cents=412_906_15,
    )
    sek.txns = build_sek(rng)

    eur = Layout(
        code="eur", currency="EUR", bank="Rheinland Privatbank AG",
        bank_lines=["Königsallee 61, 40212 Düsseldorf", "HRB 88412  ·  rheinland-privatbank.example"],
        title="Kontoauszug", page_word="Seite {n} von {m}", holder_label="Kontoinhaber",
        holder="Brandt & Söhne Feinmechanik GmbH", org_line="USt-IdNr. DE298113402  ·  Industriestr. 22, 50735 Köln",
        iban_label="IBAN", iban=iban("DE", "370502990012345678"), bic="RHPBDEDDXXX", currency_label="Währung",
        period_label="Zeitraum", summary={"opening": "Alter Kontostand", "in": "Summe Haben",
                                          "out": "Summe Soll", "closing": "Neuer Kontostand"},
        columns=[Col("date", "Buchungstag", MARGIN), Col("value_date", "Wertstellung", MARGIN + 62),
                 Col("text", "Verwendungszweck", MARGIN + 126), Col("ref", "Referenz", 330),
                 Col("amount", "Betrag", 470, True), Col("balance", "Saldo", PAGE_W - MARGIN, True)],
        date_fmt=d_dot, money=fmt_dot_trailing, signed_column=True, opening_cents=96_318_52,
        carry=("Übertrag auf Seite", "Übertrag von Seite"),
    )
    eur.txns = build_eur(rng)

    pln = Layout(
        code="pln", currency="PLN", bank="Bank Wiślany S.A.",
        bank_lines=["ul. Grodzka 42, 31-044 Kraków", "KRS 0000412233  ·  bankwislany.example"],
        title="Wyciąg z rachunku", page_word="Strona {n} z {m}", holder_label="Posiadacz rachunku",
        holder="Zielony Ogród Sp. z o.o.", org_line="NIP 676-245-11-09  ·  ul. Różana 7, 30-418 Kraków",
        iban_label="IBAN", iban=iban("PL", "109010140000071219812874"), bic="BWISPLPK", currency_label="Waluta",
        period_label="Okres", summary={"opening": "Saldo początkowe", "in": "Suma uznań",
                                       "out": "Suma obciążeń", "closing": "Saldo końcowe"},
        columns=[Col("date", "Data operacji", MARGIN), Col("text", "Opis operacji", MARGIN + 72),
                 Col("ref", "Nr ref.", 318), Col("out", "Obciążenia", 440, True),
                 Col("in", "Uznania", 500, True), Col("balance", "Saldo", PAGE_W - MARGIN, True)],
        date_fmt=d_slash, money=fmt_space, signed_column=False, opening_cents=58_204_90,
        opening_row_label="Saldo początkowe",
    )
    pln.txns = build_pln(rng)
    dkk = Layout(
        code="dkk", currency="DKK", bank="Øresund Sparekasse",
        bank_lines=["Havnegade 21, 1058 København K", "CVR 31 44 28 07  ·  oresund-sparekasse.example"],
        title="Kontoudtog", page_word="Side {n} af {m}", holder_label="Kontohaver",
        holder="Lindholm Arkitekter ApS", org_line="CVR 40 61 22 93  ·  Bredgade 30, 1260 København K",
        iban_label="IBAN", iban=iban("DK", "30000012345678"), bic="ORSPDKKK", currency_label="Valuta",
        period_label="Periode", summary={"opening": "Indgående saldo", "in": "Indsat i alt",
                                         "out": "Hævet i alt", "closing": "Udgående saldo"},
        columns=[Col("date", "Dato", MARGIN), Col("text", "Tekst", MARGIN + 58),
                 Col("value_date", "Rentedato", 268), Col("ref", "Bilag", 318),
                 Col("amount", "Beløb", 470, True), Col("balance", "Saldo", PAGE_W - MARGIN, True)],
        date_fmt=d_dot, money=fmt_dot, signed_column=True, opening_cents=173_640_25,
    )
    dkk.txns = build_dkk(random.Random(20261101))
    return {"nok": nok, "sek": sek, "dkk": dkk, "eur": eur, "pln": pln}


# ----------------------------------------------------------------- render


def _compute_balances(lay: Layout) -> None:
    bal = lay.opening_cents
    for t in lay.txns:
        bal += t.cents
        t.balance = bal


def _rows_per_page(lay: Layout) -> list[list[int]]:
    """Return lists of txn indexes per page (rows with a detail line take two slots)."""
    first_top, next_top, bottom = PAGE_H - 252, PAGE_H - 120, 80
    pages: list[list[int]] = [[]]
    y = first_top
    for i, t in enumerate(lay.txns):
        need = ROW_H * (2 if t.detail else 1)
        if y - need < bottom:
            pages.append([])
            y = next_top
        pages[-1].append(i)
        y -= need
    return pages


def _text(c: canvas.Canvas, x: float, y: float, s: str, size: float = 8, bold: bool = False,
          color=INK, right: bool = False) -> None:
    c.setFont(FONT_BOLD if bold else FONT, size)
    c.setFillColor(color)
    (c.drawRightString if right else c.drawString)(x, y, s)


def render(lay: Layout, tamper_row: int | None = None,
           period: tuple[date, date] = (date(2026, 10, 1), date(2026, 10, 31))) -> tuple[bytes, dict]:
    """Render the statement. ``tamper_row`` (1-based) prints a digit-transposed amount on that row."""
    _compute_balances(lay)
    total_in = sum(t.cents for t in lay.txns if t.cents > 0)
    total_out = -sum(t.cents for t in lay.txns if t.cents < 0)
    closing = lay.txns[-1].balance
    pages = _rows_per_page(lay)
    tampered_info = None

    buf = io.BytesIO()
    c = canvas.Canvas(buf, pagesize=A4)
    c.setTitle(f"{lay.title} {lay.holder} {period[0]:%m/%Y}")
    c.setAuthor(lay.bank)
    c.setCreator("SaldoProof sample generator (fictional data)")

    def table_header(y: float) -> float:
        c.setFillColor(BAND)
        c.rect(MARGIN - 4, y - 4, PAGE_W - 2 * MARGIN + 8, 15, stroke=0, fill=1)
        for col in lay.columns:
            _text(c, col.x, y, col.label, 7.5, bold=True, right=col.right)
        return y - 17

    def money_cells(t: Txn, y: float, printed_cents: int) -> None:
        for col in lay.columns:
            if col.key == "out" and printed_cents < 0:
                _text(c, col.x, y, lay.money(-printed_cents), right=True)
            elif col.key == "in" and printed_cents > 0:
                _text(c, col.x, y, lay.money(printed_cents), right=True)
            elif col.key == "amount":
                _text(c, col.x, y, lay.money(printed_cents), right=True)
            elif col.key == "balance":
                _text(c, col.x, y, fmt_space(t.balance) if lay.money is fmt_space else fmt_dot(t.balance), right=True)

    def col_x(key: str) -> float | None:
        return next((col.x for col in lay.columns if col.key == key), None)

    for p, idxs in enumerate(pages, start=1):
        # --- page chrome
        _text(c, MARGIN, PAGE_H - 52, lay.bank, 15, bold=True)
        _text(c, PAGE_W - MARGIN, PAGE_H - 50, lay.title.upper(), 9, bold=True, color=MUTED, right=True)
        _text(c, PAGE_W - MARGIN, PAGE_H - 62, lay.page_word.format(n=p, m=len(pages)), 7.5, color=MUTED, right=True)
        for i, ln in enumerate(lay.bank_lines):
            _text(c, MARGIN, PAGE_H - 66 - i * 10, ln, 7, color=MUTED)
        c.setStrokeColor(RULE)
        c.setLineWidth(0.5)
        c.line(MARGIN, PAGE_H - 92, PAGE_W - MARGIN, PAGE_H - 92)

        if p == 1:
            y = PAGE_H - 116
            _text(c, MARGIN, y, f"{lay.holder_label}: {lay.holder}", 9, bold=True)
            _text(c, MARGIN, y - 12, lay.org_line, 7.5, color=MUTED)
            _text(c, MARGIN, y - 30, f"{lay.iban_label}: {lay.iban}", 8.5)
            _text(c, MARGIN, y - 42, f"BIC: {lay.bic}", 8.5)
            _text(c, MARGIN, y - 54, f"{lay.currency_label}: {lay.currency}", 8.5)
            _text(c, MARGIN, y - 66, f"{lay.period_label}: {lay.date_fmt(period[0])} - {lay.date_fmt(period[1])}", 8.5)

            # summary box
            bx, bw, by = 330, PAGE_W - MARGIN - 330, y + 10
            c.setStrokeColor(RULE)
            c.rect(bx, by - 84, bw, 84, stroke=1, fill=0)
            rows = [("opening", lay.opening_cents), ("in", total_in), ("out", total_out), ("closing", closing)]
            for i, (k, v) in enumerate(rows):
                yy = by - 18 - i * 18
                bold = k in ("opening", "closing")
                _text(c, bx + 10, yy, lay.summary[k], 8.5, bold=bold)
                shown = fmt_space(v) if lay.money is fmt_space else fmt_dot(v)
                _text(c, bx + bw - 10, yy, shown, 8.5, bold=bold, right=True)
            y = table_header(PAGE_H - 238)
        else:
            y = table_header(PAGE_H - 108)

        prev_balance = lay.opening_cents if p == 1 else lay.txns[idxs[0] - 1].balance
        if p == 1 and lay.opening_row_label:
            _text(c, col_x("date"), y, lay.date_fmt(period[0]))
            _text(c, col_x("text"), y, lay.opening_row_label, bold=True)
            _text(c, PAGE_W - MARGIN, y, fmt_space(lay.opening_cents), right=True)
            y -= ROW_H
        if p > 1 and lay.carry:
            label = f"{lay.carry[1]} {p - 1}" if lay.code == "eur" else lay.carry[1]
            _text(c, col_x("text"), y, label, color=MUTED)
            _text(c, PAGE_W - MARGIN, y, fmt_space(prev_balance) if lay.money is fmt_space else fmt_dot(prev_balance),
                  color=MUTED, right=True)
            y -= ROW_H

        for i in idxs:
            t = lay.txns[i]
            printed = t.cents
            if tamper_row is not None and i + 1 == tamper_row:
                digits = list(f"{abs(t.cents):d}")
                # transpose two adjacent differing digits of the integer part (classic keying error)
                for j in range(len(digits) - 4, -1, -1):
                    if digits[j] != digits[j + 1]:
                        digits[j], digits[j + 1] = digits[j + 1], digits[j]
                        break
                printed = int("".join(digits)) * (1 if t.cents > 0 else -1)
                tampered_info = {"row": tamper_row, "true_cents": t.cents, "printed_cents": printed}
            _text(c, col_x("date"), y, lay.date_fmt(t.date))
            if col_x("value_date") is not None and t.value_date:
                _text(c, col_x("value_date"), y, lay.date_fmt(t.value_date), color=MUTED)
            _text(c, col_x("text"), y, t.text)
            _text(c, col_x("ref"), y, t.ref, color=MUTED)
            money_cells(t, y, printed)
            y -= ROW_H
            if t.detail:
                _text(c, col_x("text") + 6, y, t.detail, 7, color=MUTED)
                y -= ROW_H

        last = lay.txns[idxs[-1]]
        if p < len(pages) and lay.carry:
            c.setStrokeColor(RULE)
            c.line(MARGIN, y + 8, PAGE_W - MARGIN, y + 8)
            label = f"{lay.carry[0]} {p + 1}" if lay.code == "eur" else lay.carry[0]
            _text(c, col_x("text"), y - 2, label, color=MUTED)
            _text(c, PAGE_W - MARGIN, y - 2, fmt_space(last.balance) if lay.money is fmt_space else fmt_dot(last.balance),
                  color=MUTED, right=True)
        if p == len(pages) and lay.closing_row_label:
            c.setStrokeColor(RULE)
            c.line(MARGIN, y + 8, PAGE_W - MARGIN, y + 8)
            _text(c, col_x("date"), y - 4, lay.date_fmt(period[1]), bold=True)
            _text(c, col_x("text"), y - 4, lay.closing_row_label, bold=True)
            _text(c, PAGE_W - MARGIN, y - 4, fmt_space(closing), bold=True, right=True)

        _text(c, MARGIN, 40, f"{lay.bank}  ·  {lay.iban}  ·  Fictional sample document generated for SaldoProof",
              6.5, color=MUTED)
        c.showPage()

    c.save()
    truth = {
        "layout": lay.code,
        "currency": lay.currency,
        "iban": lay.iban.replace(" ", ""),
        "transactions": len(lay.txns),
        "pages": len(pages),
        "opening": lay.opening_cents,
        "closing": closing,
        "total_in": total_in,
        "total_out": total_out,
        "tampered": tampered_info,
        "period": [period[0].isoformat(), period[1].isoformat()],
    }
    return buf.getvalue(), truth


CHAIN_MONTHS = [
    # (code, first day, last day, salary label, rng seed) — continues the October NOK statement
    ("nok-2026-11", date(2026, 11, 1), date(2026, 11, 30), "november", 20261130),
    ("nok-2026-12", date(2026, 12, 1), date(2026, 12, 31), "desember", 20261231),
]


def generate_chain(october: Layout) -> dict[str, tuple[bytes, dict]]:
    """Consecutive NOK months for the chain proof: each opening balance is the previous closing balance."""
    out: dict[str, tuple[bytes, dict]] = {}
    _compute_balances(october)
    closing = october.txns[-1].balance
    for code, first, last, month, seed in CHAIN_MONTHS:
        lay = layouts()["nok"]
        lay.code = code
        lay.opening_cents = closing
        lay.txns = build_nok(random.Random(seed), start=first, span=(last - first).days, month=month)
        out[code] = render(lay, period=(first, last))
        closing = out[code][1]["closing"]
    return out


def generate_all() -> dict[str, tuple[bytes, dict]]:
    out: dict[str, tuple[bytes, dict]] = {}
    for code, lay in layouts().items():
        out[code] = render(lay)
    out["nok-tampered"] = render(layouts()["nok"], tamper_row=17)
    out.update(generate_chain(layouts()["nok"]))
    return out


def main() -> None:
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--out", default=os.path.join(root, "public", "samples"))
    args = ap.parse_args()
    os.makedirs(args.out, exist_ok=True)
    manifest = {}
    for code, (pdf, truth) in generate_all().items():
        path = os.path.join(args.out, f"statement-{code}.pdf")
        with open(path, "wb") as fh:
            fh.write(pdf)
        manifest[code] = truth
        print(f"wrote {path}  ({len(pdf) / 1024:.1f} KB, {truth['transactions']} txns, {truth['pages']} pages)")
    with open(os.path.join(args.out, "ground-truth.json"), "w") as fh:
        json.dump(manifest, fh, indent=2)


if __name__ == "__main__":
    main()
