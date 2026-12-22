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
  http.py                  JSON handler base, multipart parsing, licence check
  licensing.py             Polar licence-key validation (polar / static / mock modes)
app/[locale]/              localized pages (home + legal), root layout, metadata
components/, lib/          Next.js UI (dropzone, proof banner, ledger, exports, Pro gate)
dictionaries/              UI and legal copy for 9 languages
samples/generate_sample.py realistic fictional NOK/SEK/DKK/EUR/PLN statements + a tampered one
tests/test_parser.py       standalone test-suite & CLI
public/samples/            generated sample PDFs + precomputed engine output (demo fallback)
```

## Local development

```bash
npm install
python3 -m venv .venv && .venv/bin/pip install -r requirements-dev.txt

# terminal 1 — the Python engine on :8000 (same handler class Vercel runs)
.venv/bin/python scripts/dev_api.py

# terminal 2 — Next.js on :3000, proxies /api/* to :8000 in development
npm run dev
```

Alternatively `vercel dev` runs both together.

If the engine is not running, the **Load Sample** button falls back to the engine's
precomputed output for that sample (labelled "precomputed" in the report).

## Tests

```bash
.venv/bin/python tests/test_parser.py                       # 18 tests, no pytest needed
npm run test:chain                                          # chain proof across statements (node --test)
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

### Chain proof across statements

Drop several PDFs at once (up to 24) and each is sent to `POST /api/verify` on its own, so
every request stays within the upload limit and is discarded after its response. The browser
then chains the results (`lib/chain.ts`): one account and currency throughout, every closing
balance equal to the next opening balance to the cent, and no missing or overlapping days
between periods. A missing, replaced or edited statement breaks the chain. The samples
`statement-nok-2026-11.pdf` and `statement-nok-2026-12.pdf` continue the October NOK sample.

### CAMT.053 export

`lib/camt.ts` builds a camt.053.001.02 file in the browser for accounting programs (Exact Online, Moneybird, Odoo …).
The page says that it has not been tested in Moneybird or Exact Online: change `camt.programs` in the dictionaries and
the Dutch import guide once a file has been imported there. It does pass the Odoo community importer's parser.
Pro and Firm only, since the file needs every row. No file is made unless the statement is `verified`. The user confirms
the IBAN (a PDF also prints other parties' IBANs), and a statement across New Year gives one file per calendar year.
Tests: `npm run test:camt` (unit tests, then PDF -> XML round trip against the official XSD).

## Languages

English lives at `/`; `/no /sv /da /pl /de /fr /es /nl` are served by `app/[locale]`
(`next.config.ts` rewrites `/` → `/en` and redirects `/en` → `/`). There are no IP or
`Accept-Language` redirects. Each page emits hreflang alternates plus `x-default`.

* UI copy: `dictionaries/<locale>.ts` (typed against `dictionaries/en.ts`; plurals use
  `Intl.PluralRules`, Polish has `few`/`many`).
* Legal pages and footer: `dictionaries/legal/<locale>.ts`, operator details in `lib/legal.ts`.
* Locale metadata (switcher label, hreflang, default sample currency, date style): `lib/i18n.ts`.

Social cards: `/og/<locale>.png` (1200×630, rendered at build time by `app/og/[file]/route.tsx`
from `lib/og.tsx`) are set as `og:image` and `twitter:image` on every page. The footer has
share buttons for Facebook, LinkedIn, X, WhatsApp, Telegram, email and copy link.

The language switcher navigates client-side, so a verified statement stays on screen
(it lives only in memory, never in storage).

## SEO and guide pages

* Canonical host is `https://www.saldoproof.com` (`SITE_URL` in `lib/i18n.ts`); Vercel 308-redirects the apex to www.
* Guide (landing) pages live in `content/guides/<locale>.ts`, written natively per language, and are served by
  `app/[locale]/[slug]`. English guides sit at the root (`/bank-statement-to-excel`), via rewrites generated from
  `content/guides/en-slugs.ts`. A guide's `key` links its translations for hreflang and the language switcher; bank
  pages (e.g. `bank-dnb`) exist only in their own market.
* Structured data (`lib/schema.ts`): Organization, WebSite, SoftwareApplication with Free/Pro/Firm offers and FAQPage on
  the home page; WebPage, BreadcrumbList and FAQPage on every guide.
* `app/sitemap.ts` lists every page with its hreflang alternates. When content changes, update `HOME_UPDATED` / `HUB_UPDATED` there or `updated` on the guide; `public/googleb69a69238e62ab6c.html` verifies Google
  Search Console (keep it).

## Payments and licences (Polar.sh)

Polar is merchant of record: it runs checkout, invoices and VAT.

* **Checkout:** `NEXT_PUBLIC_POLAR_PRO_CHECKOUT_URL` / `NEXT_PUBLIC_POLAR_FIRM_CHECKOUT_URL`
  (Polar checkout links). `lib/checkout.ts` adds `locale`, `theme` and `utm_*` (stored as
  checkout metadata). Without them the buttons say checkout isn't available yet.
* **Licence keys:** give both products a *License key* benefit. Buyers paste the key in the
  Pro modal; `POST /api/activate-license` validates it against
  `api.polar.sh/v1/customer-portal/license-keys/validate` using `POLAR_ORGANIZATION_ID`
  (`POLAR_SERVER=sandbox` for testing). Keys from `POLAR_FIRM_BENEFIT_ID` count as Firm.
  The key is kept in `localStorage` and sent as `X-SaldoProof-License` with each
  verification; `/api/verify` re-validates it (cached 15 min) before returning all rows.
* **Dev mock:** without `POLAR_ORGANIZATION_ID`, and outside Vercel production,
  `SALDOPROOF-PRO-DEMO` and `SALDOPROOF-FIRM-DEMO` unlock everything.

See `.env.example` for every variable.

## Limits

* Digital (text-layer) PDFs only; scanned images return `NO_TEXT_LAYER`.
* 4.4 MB upload (Vercel's 4.5 MB request cap) and 60 pages per statement.
* Layouts are recognised through header vocabulary; a statement whose header uses unknown
  labels returns `NO_LEDGER_HEADER` — add the label to `api/_engine/vocabulary.py`.
