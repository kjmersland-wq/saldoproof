#!/usr/bin/env python3
"""CAMT.053 round trip: fictional PDF -> engine -> lib/camt.ts -> official XSD -> compare with ground truth.

The Dutch and Belgian layouts are invented from common labels, not copies of real bank statements.
Run: .venv/bin/python tests/test_camt.py   (needs node and requirements-dev.txt)
"""

from __future__ import annotations

import json
import os
import random
import subprocess
import sys
from datetime import date

from lxml import etree

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path[:0] = [os.path.join(ROOT, "api"), os.path.join(ROOT, "samples")]

from _engine.pipeline import analyze_pdf  # noqa: E402
from generate_sample import MARGIN, PAGE_W, Col, Layout, Txn, d_dot, d_slash, fmt_dot, generate_all, iban, render  # noqa: E402

SCHEMA = etree.XMLSchema(etree.parse(os.path.join(ROOT, "tests", "fixtures", "camt.053.001.02.xsd")))
NS = {"c": "urn:iso:std:iso:20022:tech:xsd:camt.053.001.02"}


def _txns(texts: list[tuple[str, int]], start: date = date(2026, 10, 1)) -> list[Txn]:
    rng = random.Random(7)
    return [
        Txn(date.fromordinal(start.toordinal() + i), text, str(rng.randint(10**7, 10**8)), sign * rng.randint(10_00, 4_000_00))
        for i, (text, sign) in enumerate(texts)
    ]


def dutch() -> Layout:
    lay = Layout(
        code="nl", currency="EUR", bank="Voorbeeldbank N.V.", bank_lines=["Voorbeeldstraat 1, Utrecht"],
        title="Rekeningafschrift", page_word="Pagina {n} van {m}", holder_label="Rekeninghouder",
        holder="Bakkerij De Vries & Zn B.V.", org_line="KvK 00000000", iban_label="IBAN",
        iban=iban("NL", "VBLD0123456789"), bic="VBLDNL2A", currency_label="Valuta", period_label="Periode",
        summary={"opening": "Vorig saldo", "in": "Totaal bijgeschreven", "out": "Totaal afgeschreven", "closing": "Nieuw saldo"},
        columns=[Col("date", "Boekdatum", MARGIN), Col("text", "Omschrijving", MARGIN + 62), Col("ref", "Referentie", 318),
                 Col("out", "Bedrag af", 440, True), Col("in", "Bedrag bij", 500, True), Col("balance", "Saldo", PAGE_W - MARGIN, True)],
        date_fmt=d_dot, money=fmt_dot, signed_column=False, opening_cents=12_345_67,
    )
    lay.txns = _txns([("Factuur 1001 Café Jansen", 1), ("Huur bedrijfspand", -1), ("Pinbetalingen", 1), ("Belastingdienst BTW", -1)] * 4)
    return lay


def belgian_french() -> Layout:
    lay = Layout(
        code="be", currency="EUR", bank="Banque Exemple SA", bank_lines=["Rue de l'Exemple 1, Bruxelles"],
        title="Extrait de compte", page_word="Page {n} de {m}", holder_label="Titulaire", holder="Atelier Dubois SRL",
        org_line="BE 0000.000.000", iban_label="IBAN", iban=iban("BE", "999000000123"), bic="EXEMBEBB",
        currency_label="Devise", period_label="Période",
        summary={"opening": "Ancien solde", "in": "Total crédit", "out": "Total débit", "closing": "Nouveau solde"},
        columns=[Col("date", "Date comptable", MARGIN), Col("text", "Communication", MARGIN + 82), Col("ref", "Référence", 330),
                 Col("amount", "Montant", 470, True), Col("balance", "Solde", PAGE_W - MARGIN, True)],
        date_fmt=d_slash, money=fmt_dot, signed_column=True, opening_cents=-250_10,
    )
    lay.txns = _txns([("Virement client Lefèvre", 1), ("Loyer atelier", -1), ("Électricité", -1)] * 5)
    return lay


def build(result: dict) -> list[dict]:
    st = result["statement"]
    out = subprocess.run(
        ["node", "--experimental-strip-types", os.path.join(ROOT, "tests", "camt_cli.ts")],
        input=json.dumps({"result": result, "iban": st["iban"], "currency": st["currency"]}),
        capture_output=True, text=True, encoding="utf-8", check=True,
    )
    return json.loads(out.stdout)


def cents(node) -> int:
    value = int(node.findtext("c:Amt", namespaces=NS).replace(".", ""))
    return -value if node.findtext("c:CdtDbtInd", namespaces=NS) == "DBIT" else value


def check(code: str, pdf: bytes, truth: dict) -> list[dict]:
    result = analyze_pdf(pdf, unlocked=True)
    assert result["verified"], f"{code}: {result['status']} {result['warnings']}"
    files = build(result)
    entries = []
    for i, f in enumerate(files):
        doc = etree.fromstring(f["xml"].encode())
        SCHEMA.assertValid(doc)
        stmt = doc.find(".//c:Stmt", NS)
        assert stmt.findtext("c:Acct/c:Id/c:IBAN", namespaces=NS) == truth["iban"].replace(" ", "")
        opening, closing = (cents(b) for b in stmt.findall("c:Bal", NS))
        rows = stmt.findall("c:Ntry", NS)
        assert opening + sum(map(cents, rows)) == closing
        if i == 0:
            assert opening == truth["opening"]
        entries += rows
    assert closing == truth["closing"]
    assert len(entries) == truth["transactions"]
    for ntry, row in zip(entries, result["transactions"], strict=True):
        assert ntry.findtext("c:BookgDt/c:Dt", namespaces=NS) == row["date"]
        assert cents(ntry) == int(row["amount"].replace(".", ""))
        assert "".join(ntry.xpath(".//c:Ustrd/text()", namespaces=NS)).startswith(row["description"][:40])
    return files


def test_every_clean_sample():
    for code, (pdf, truth) in generate_all().items():
        if not truth["tampered"]:
            check(code, pdf, truth)


def test_dutch_and_belgian_labels():
    for lay in (dutch(), belgian_french()):
        check(lay.code, *render(lay))


def test_tampered_statement_gives_no_file():
    result = analyze_pdf(generate_all()["nok-tampered"][0], unlocked=True)
    try:
        build(result)
    except subprocess.CalledProcessError as exc:
        assert "NOT_VERIFIED" in exc.stderr
    else:
        raise AssertionError("a file was built from a tampered statement")


if __name__ == "__main__":
    for name, fn in list(globals().items()):
        if name.startswith("test_"):
            fn()
            print(f"PASS  {name}")
