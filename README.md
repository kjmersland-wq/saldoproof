# SaldoProof

**Bank statement PDFs. Mathematically verified.** — [saldoproof.com](https://saldoproof.com)

SaldoProof converts European bank statement PDFs to CSV/XLSX and *proves* the result:
every running balance must follow from the row above, and the statement must reconcile
`opening + Σ credits − Σ debits = closing` to the cent. Extraction is deterministic and
coordinate-based (pdfplumber bounding boxes) — no AI, no guessing.

PDFs are processed in memory (`io.BytesIO`) and never written to disk, logged or stored.

## Stack

| Layer | Tech |
| --- | --- |
| Frontend | Next.js 16 (App Router), TypeScript, Tailwind CSS v4, lucide-react, Inter + JetBrains Mono |
| Engine | Python 3.12 Vercel Function at `api/verify.py` (stdlib `BaseHTTPRequestHandler` + `pdfplumber`) |
| Hosting | Vercel (Next.js + file-based Python function, see `vercel.json`) |

## Project layout

```
api/verify.py              POST /api/verify — Vercel Python function (multipart or raw PDF)
api/_engine/               the engine (underscore = not deployed as its own function)
  amounts.py               strict European amount parser (1 250,50 · 1.250,50- · (1,250.50) · CR/DR)
  dates.py                 DD.MM.YYYY · DD/MM/YYYY · YYYY-MM-DD · DD.MM.YY · DD.MM (+year hint)
  layout.py                words -> visual lines -> segments, all with X/Y coordinates
  vocabulary.py            column & balance labels in EN/NO/SV/DA/DE/PL/FR/NL/FI
  statement.py             header detection, geometric column assignment, metadata (IBAN, period…)
  reconcile.py             the SaldoProof Verification Algorithm (row chain + global proof)
  pipeline.py              PDF bytes -> JSON payload, free-preview gating
  http.py                  multipart parsing, licence check hook
app/, components/, lib/    Next.js UI (dropzone, proof banner, ledger, exports, Pro gate)
samples/generate_sample.py realistic fictional NOK/SEK/EUR/PLN statements + a tampered one
tests/test_parser.py       standalone test-suite & CLI
public/samples/            generated sample PDFs + precomputed engine output (demo fallback)
```

## Local development

```bash
npm install
python3 -m venv .venv && .venv/bin/pip install -r requirements-dev.txt

# terminal 1 — the Python engine on :8000 (same handler class Vercel runs)
.venv/bin/python scripts/dev_api.py

# terminal 2 — Next.js on :3000, proxies /api/verify to :8000 in development
npm run dev
```

Alternatively `vercel dev` runs both together.

If the engine is not running, the **Load Sample** button falls back to the engine's
precomputed output for that sample (labelled "precomputed" in the report).

## Tests

```bash
.venv/bin/python tests/test_parser.py                       # 13 tests, no pytest needed
.venv/bin/python tests/test_parser.py some-statement.pdf    # print the proof for any PDF
.venv/bin/python samples/generate_sample.py                 # regenerate public/samples/*
npm run typecheck && npm run lint && npm run build
```

The end-to-end tests render each sample in memory and compare the engine with the
generator's ground truth cent-for-cent, check that the tampered statement is flagged on
exactly the altered row, and boot the real HTTP handler for a multipart round-trip.

## API

`POST /api/verify` with `multipart/form-data` (field `file`) or `Content-Type: application/pdf`.

Response (abridged):

```jsonc
{
  "verified": true,
  "status": "verified",            // verified | discrepancy | unverifiable
  "summary": { "opening_balance": "284512.40", "total_credits": "…", "total_debits": "…",
               "calculated_closing": "…", "stated_closing": "…", "discrepancy": "0.00",
               "rows_verified": 62, "transaction_count": 62 },
  "transactions": [ /* first 10 rows unless licensed */ ],
  "flagged_rows": [ /* rows that break the chain, always disclosed */ ],
  "row_checks": [ { "index": 1, "ok": true }, … ],
  "warnings": [ … ],
  "csv_preview": "Date,Value date,…"
}
```

All money values are strings with two decimals (computed with `Decimal`, never floats).

## Monetisation seam

* **Gate:** the API returns 10 rows unless the request carries a valid `X-SaldoProof-License`
  header. Valid keys come from `SALDOPROOF_PRO_LICENSE_KEYS` (comma-separated) for now —
  replace `licence_is_valid()` in `api/_engine/http.py` with a Lemon Squeezy licence
  validation or a Stripe session check.
* **Checkout:** set `NEXT_PUBLIC_CHECKOUT_URL_PRO` / `NEXT_PUBLIC_CHECKOUT_URL_FIRM` to a
  Lemon Squeezy buy link or Stripe Payment Link (`lib/checkout.ts`). Prices shown in the UI
  are placeholders in `lib/checkout.ts` and `components/site/Pricing.tsx`.

## Limits

* Digital (text-layer) PDFs only; scanned images return `NO_TEXT_LAYER`.
* 4.4 MB upload (Vercel's 4.5 MB request cap) and 60 pages per statement.
* Layouts are recognised through header vocabulary; a statement whose header uses unknown
  labels returns `NO_LEDGER_HEADER` — add the label to `api/_engine/vocabulary.py`.
