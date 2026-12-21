#!/usr/bin/env python3
"""SaldoProof engine test-suite.

Runs standalone (no pytest needed) or under pytest:

    python tests/test_parser.py                      # full suite
    python tests/test_parser.py path/to/statement.pdf  # analyse any PDF and print the proof
    pytest tests/

The end-to-end tests render every sample statement in memory with
``samples/generate_sample.py`` (needs reportlab) and compare the engine's
output to the generator's ground truth, cent for cent.
"""

from __future__ import annotations

import json
import os
import sys
import threading
import traceback
import urllib.request
import uuid
from decimal import Decimal
from http.server import HTTPServer

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "api"))
sys.path.insert(0, os.path.join(ROOT, "samples"))

from _engine import analyze_pdf  # noqa: E402
from _engine.amounts import parse_amount  # noqa: E402
from _engine.dates import parse_date  # noqa: E402
from _engine.http import extract_pdf  # noqa: E402
from _engine.statement import find_iban  # noqa: E402

D = Decimal


def cents(s: str | None) -> int | None:
    return None if s is None else int(D(s) * 100)


# ------------------------------------------------------------------ units


def test_european_amounts():
    cases = {
        "1 250,50": D("1250.50"),
        "1\u00a0250,50": D("1250.50"),
        "1\u202f250,50": D("1250.50"),
        "-1.250,50": D("-1250.50"),
        "1.250,50-": D("-1250.50"),
        "1.250,50+": D("1250.50"),
        "−1 250,50": D("-1250.50"),
        "(1,250.50)": D("-1250.50"),
        "1,250.50": D("1250.50"),
        "1250,50": D("1250.50"),
        "1.234.567,89": D("1234567.89"),
        "245,00 DR": D("-245.00"),
        "245,00 CR": D("245.00"),
        "EUR 1.250,50": D("1250.50"),
        "1 250,50 kr": D("1250.50"),
        "0,00": D("0.00"),
    }
    for raw, want in cases.items():
        got = parse_amount(raw)
        assert got == want, f"{raw!r}: expected {want}, got {got}"


def test_rejects_non_amounts():
    for raw in ["7012345678", "01.10.2026", "2026-10-01", "1.250.50", "12,5", "1250.5", "NO93 8601", "", "abc", "1 25,50"]:
        assert parse_amount(raw) is None, f"{raw!r} must not parse as an amount"


def test_european_dates():
    assert parse_date("31.10.2026").isoformat() == "2026-10-31"
    assert parse_date("31/10/2026").isoformat() == "2026-10-31"
    assert parse_date("31-10-2026").isoformat() == "2026-10-31"
    assert parse_date("2026-10-31").isoformat() == "2026-10-31"
    assert parse_date("31.10.26").isoformat() == "2026-10-31"
    assert parse_date("31.10", year_hint=2026).isoformat() == "2026-10-31"
    assert parse_date("31.10") is None
    assert parse_date("31.02.2026") is None
    assert parse_date("Lønn") is None


def test_iban_checksum():
    iban, ok = find_iban("Konto: NO93 8601 1117 947 BIC: DNBANOKK")
    assert (iban, ok) == ("NO9386011117947", True)
    iban, ok = find_iban("IBAN DE89 3704 0044 0532 0130 00")
    assert (iban, ok) == ("DE89370400440532013000", True)
    iban, ok = find_iban("IBAN DE88 3704 0044 0532 0130 00")
    assert ok is False


def test_multipart_extraction():
    boundary = uuid.uuid4().hex
    pdf = b"%PDF-1.4 fake"
    body = (
        f"--{boundary}\r\nContent-Disposition: form-data; name=\"note\"\r\n\r\nhello\r\n"
        f"--{boundary}\r\nContent-Disposition: form-data; name=\"file\"; filename=\"s.pdf\"\r\n"
        f"Content-Type: application/pdf\r\n\r\n"
    ).encode() + pdf + f"\r\n--{boundary}--\r\n".encode()
    assert extract_pdf(f"multipart/form-data; boundary={boundary}", body) == pdf
    assert extract_pdf("application/pdf", pdf) == pdf
    assert extract_pdf("text/plain", pdf) is None


# ------------------------------------------------------------------ end-to-end


def _samples():
    from generate_sample import generate_all  # needs reportlab

    if not hasattr(_samples, "cache"):
        _samples.cache = generate_all()
    return _samples.cache


def _check_clean(code: str):
    pdf, truth = _samples()[code]
    r = analyze_pdf(pdf, unlocked=True)
    s = r["summary"]
    assert r["verified"] is True, f"{code}: {r['status']} {r['warnings'][:2]}"
    assert r["status"] == "verified"
    assert s["discrepancy"] == "0.00"
    assert s["transaction_count"] == truth["transactions"]
    assert s["rows_verified"] == truth["transactions"]
    assert cents(s["opening_balance"]) == truth["opening"]
    assert cents(s["stated_closing"]) == truth["closing"]
    assert cents(s["calculated_closing"]) == truth["closing"]
    assert cents(s["total_credits"]) == truth["total_in"]
    assert cents(s["total_debits"]) == truth["total_out"]
    assert r["statement"]["currency"] == truth["currency"]
    assert r["statement"]["iban"] == truth["iban"] and r["statement"]["iban_valid"] is True
    assert r["processing"]["pages"] == truth["pages"]
    assert not [w for w in r["warnings"] if w["severity"] == "error"], r["warnings"]
    return r


def test_sample_nok_debit_credit_columns():
    r = _check_clean("nok")
    first = r["transactions"][0]
    assert first["value_date"] is not None, "value-date column should be read"
    # wrapped description lines are folded into their transaction
    assert any("Kurs" in t["description"] for t in r["transactions"])


def test_sample_sek_signed_amount_iso_dates():
    r = _check_clean("sek")
    assert r["statement"]["date_format"] == "YYYY-MM-DD"


def test_sample_dkk_signed_dot_grouping():
    r = _check_clean("dkk")
    assert r["statement"]["account_holder"] == "Lindholm Arkitekter ApS"


def test_sample_eur_trailing_sign():
    r = _check_clean("eur")
    assert r["statement"]["date_format"] == "DD.MM.YYYY"


def test_sample_pln_slash_dates_diacritics():
    r = _check_clean("pln")
    assert r["statement"]["date_format"] == "DD/MM/YYYY"
    assert r["statement"]["account_holder"] == "Zielony Ogród Sp. z o.o."


def test_tampered_row_is_pinpointed():
    pdf, truth = _samples()["nok-tampered"]
    r = analyze_pdf(pdf, unlocked=True)
    t = truth["tampered"]
    assert r["verified"] is False and r["status"] == "discrepancy"
    assert r["summary"]["rows_failed"] == 1
    assert r["first_failure"]["row"] == t["row"]
    drift = abs(t["printed_cents"]) - abs(t["true_cents"])
    assert abs(cents(r["summary"]["discrepancy"])) == abs(drift)
    assert r["first_failure"]["diagnosis_code"] == "TRANSPOSITION"
    # free tier still discloses the failing row even though it is beyond the preview
    free = analyze_pdf(pdf, unlocked=False)
    assert [f["index"] for f in free["flagged_rows"]] == [t["row"]]


def test_chain_samples_carry_balances_over():
    """November and December continue October's account: each opening is the previous closing."""
    prev = _check_clean("nok")
    for code, start in (("nok-2026-11", "2026-11-01"), ("nok-2026-12", "2026-12-01")):
        r = _check_clean(code)
        assert r["statement"]["period_start"] == start
        assert r["statement"]["iban"] == prev["statement"]["iban"]
        assert r["summary"]["opening_balance"] == prev["summary"]["stated_closing"]
        prev = r


def test_free_preview_gate():
    pdf, truth = _samples()["nok"]
    r = analyze_pdf(pdf, unlocked=False)
    assert len(r["transactions"]) == 10
    assert r["access"]["locked_rows"] == truth["transactions"] - 10
    assert len(r["row_checks"]) == truth["transactions"]  # proof still covers every row
    assert r["csv_preview"].count("\n") == 11  # header + 10 rows


def test_rejects_non_pdf():
    from _engine import EngineError

    try:
        analyze_pdf(b"hello world")
    except EngineError as e:
        assert e.status == 415
    else:
        raise AssertionError("non-PDF accepted")


def test_http_handler_roundtrip():
    """Boot the real Vercel handler on a local port and POST a sample statement."""
    import verify  # api/verify.py

    pdf, _ = _samples()["eur"]
    srv = HTTPServer(("127.0.0.1", 0), verify.handler)
    th = threading.Thread(target=srv.serve_forever, daemon=True)
    th.start()
    try:
        boundary = uuid.uuid4().hex
        body = (
            f"--{boundary}\r\nContent-Disposition: form-data; name=\"file\"; filename=\"s.pdf\"\r\n"
            "Content-Type: application/pdf\r\n\r\n"
        ).encode() + pdf + f"\r\n--{boundary}--\r\n".encode()
        req = urllib.request.Request(
            f"http://127.0.0.1:{srv.server_port}/api/verify",
            data=body,
            headers={"Content-Type": f"multipart/form-data; boundary={boundary}"},
            method="POST",
        )
        with urllib.request.urlopen(req, timeout=30) as resp:
            assert resp.headers["Cache-Control"].startswith("no-store")
            assert resp.headers["X-SaldoProof-Retention"] == "none"
            data = json.loads(resp.read())
        assert data["verified"] is True and data["summary"]["discrepancy"] == "0.00"
    finally:
        srv.shutdown()


# ------------------------------------------------------------------ licensing (Polar.sh)


class _Env:
    """Temporarily set/unset environment variables."""

    def __init__(self, **values):
        self.values = values
        self.saved = {}

    def __enter__(self):
        for k, v in self.values.items():
            self.saved[k] = os.environ.get(k)
            if v is None:
                os.environ.pop(k, None)
            else:
                os.environ[k] = v

    def __exit__(self, *exc):
        for k, v in self.saved.items():
            if v is None:
                os.environ.pop(k, None)
            else:
                os.environ[k] = v


def _fake_polar():
    """A local stand-in for api.polar.sh's licence validation endpoint."""
    from http.server import BaseHTTPRequestHandler

    class FakePolar(BaseHTTPRequestHandler):
        calls = []

        def do_POST(self):
            body = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
            FakePolar.calls.append((self.path, body))
            if body.get("key") == "POLAR-GOOD-KEY" and body.get("organization_id") == "org_123":
                payload = json.dumps({"status": "granted", "benefit_id": "ben_firm", "display_key": "****-D-KEY"}).encode()
                self.send_response(200)
            else:
                payload = json.dumps({"error": "ResourceNotFound", "detail": "License key not found"}).encode()
                self.send_response(404)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)

        def log_message(self, *a):
            pass

    srv = HTTPServer(("127.0.0.1", 0), FakePolar)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, FakePolar


def test_license_mock_mode():
    from _engine.licensing import validate_license

    with _Env(POLAR_ORGANIZATION_ID=None, VERCEL_ENV=None, SALDOPROOF_PRO_LICENSE_KEYS=None):
        assert validate_license("SALDOPROOF-PRO-DEMO").plan == "pro"
        assert validate_license("saldoproof-firm-demo").plan == "firm"
        assert validate_license("nope").valid is False
    with _Env(POLAR_ORGANIZATION_ID=None, VERCEL_ENV="production", SALDOPROOF_ALLOW_MOCK_LICENSES=None):
        r = validate_license("SALDOPROOF-PRO-DEMO")
        assert r.valid is False and r.reason == "NOT_CONFIGURED"


def test_license_polar_validation():
    from _engine.licensing import validate_license

    srv, fake = _fake_polar()
    try:
        env = dict(POLAR_ORGANIZATION_ID="org_123", POLAR_API_BASE=f"http://127.0.0.1:{srv.server_port}",
                   POLAR_FIRM_BENEFIT_ID="ben_firm", SALDOPROOF_PRO_LICENSE_KEYS=None)
        with _Env(**env):
            ok = validate_license("POLAR-GOOD-KEY", use_cache=False)
            assert ok.valid and ok.plan == "firm" and ok.mode == "polar"
            assert fake.calls[-1][0] == "/v1/customer-portal/license-keys/validate"
            bad = validate_license("POLAR-BAD-KEY", use_cache=False)
            assert bad.valid is False and bad.reason == "NOT_FOUND"
            # demo keys are not accepted once Polar is configured
            assert validate_license("SALDOPROOF-PRO-DEMO", use_cache=False).valid is False
        with _Env(POLAR_ORGANIZATION_ID="org_123", POLAR_API_BASE="http://127.0.0.1:9"):
            down = validate_license("ANY-KEY", use_cache=False)
            assert down.valid is False and down.reason == "UPSTREAM_ERROR"
    finally:
        srv.shutdown()


def test_activate_endpoint_and_unlock():
    import importlib.util

    spec = importlib.util.spec_from_file_location("activate_license", os.path.join(ROOT, "api", "activate-license.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    srv = HTTPServer(("127.0.0.1", 0), mod.handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    try:
        with _Env(POLAR_ORGANIZATION_ID=None, VERCEL_ENV=None):
            def post(key):
                req = urllib.request.Request(
                    f"http://127.0.0.1:{srv.server_port}/api/activate-license",
                    data=json.dumps({"key": key}).encode(), headers={"Content-Type": "application/json"}, method="POST")
                with urllib.request.urlopen(req, timeout=10) as resp:
                    return json.loads(resp.read())

            assert post("SALDOPROOF-PRO-DEMO") == {"valid": True, "plan": "pro", "mode": "mock", "display_key": "SALDOPROOF-PRO-DEMO"}
            assert post("wrong")["valid"] is False

            from _engine.http import licence_is_valid

            pdf, truth = _samples()["nok"]
            assert licence_is_valid("SALDOPROOF-PRO-DEMO")
            full = analyze_pdf(pdf, unlocked=licence_is_valid("SALDOPROOF-PRO-DEMO"))
            assert len(full["transactions"]) == truth["transactions"]
    finally:
        srv.shutdown()


# ------------------------------------------------------------------ CLI


def _print_proof(path: str) -> int:
    with open(path, "rb") as fh:
        r = analyze_pdf(fh.read(), unlocked=True)
    s, st = r["summary"], r["statement"]
    print(f"\n  {os.path.basename(path)}  ·  {st['currency']}  ·  {st['iban'] or 'no IBAN'}  ·  {r['processing']['pages']} pages")
    print(f"  Opening balance      {s['opening_balance']:>16}  ({s['opening_source']})")
    print(f"  + Credits ({s['credit_count']:>3})      {s['total_credits']:>16}")
    print(f"  - Debits  ({s['debit_count']:>3})      {s['total_debits']:>16}")
    print(f"  = Calculated closing {s['calculated_closing']:>16}")
    print(f"    Stated closing     {s['stated_closing']:>16}  ({s['closing_source']})")
    print(f"    Discrepancy        {s['discrepancy']:>16}")
    print(f"  Rows verified {s['rows_verified']}/{s['transaction_count']}  ->  {r['status'].upper()}")
    for w in r["warnings"]:
        print(f"  [{w['severity']}] {w['message']}")
    return 0 if r["verified"] else 1


def main(argv: list[str]) -> int:
    if argv:
        return max(_print_proof(p) for p in argv)
    tests = [(n, f) for n, f in sorted(globals().items()) if n.startswith("test_") and callable(f)]
    failed = 0
    for name, fn in tests:
        try:
            fn()
            print(f"  PASS  {name}")
        except Exception:
            failed += 1
            print(f"  FAIL  {name}")
            traceback.print_exc()
    print(f"\n{len(tests) - failed}/{len(tests)} passed")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
