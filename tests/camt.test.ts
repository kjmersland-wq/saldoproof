/** CAMT.053 export tests — run with `npm run test:camt`. Schema validation: tests/test_camt.py. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { buildCamt, camtBlocker, isValidIban } from "../lib/camt.ts";
import type { LedgerRow, VerifyResult } from "../lib/types.ts";

const IBAN = "NL91 ABNA 0417 1643 00";

function statement(rows: [date: string, amount: string, text?: string][], opening = "100.00"): VerifyResult {
  const cents = (v: string) => Math.round(Number(v) * 100);
  const closing = (rows.reduce((s, r) => s + cents(r[1]), cents(opening)) / 100).toFixed(2);
  return {
    status: "verified",
    statement: { account_holder: "Bakker & Zn <BV>", iban: null, currency: "EUR", period_start: rows[0]?.[0] ?? null, period_end: rows.at(-1)?.[0] ?? null },
    summary: { opening_balance: opening, calculated_closing: closing },
    transactions: rows.map(
      ([date, amount, description = "Betaling"], i) =>
        ({ index: i + 1, date, value_date: null, description, reference: "", amount }) as LedgerRow,
    ),
    access: { unlocked: true, locked_rows: 0 },
  } as unknown as VerifyResult;
}
const build = (r: VerifyResult) => buildCamt(r, { iban: IBAN, currency: "EUR" });

test("IBAN length and checksum", () => {
  assert.equal(isValidIban(IBAN), true);
  assert.equal(isValidIban("be68 5390 0754 7034"), true);
  assert.equal(isValidIban("NL91ABNA0417164301"), false);
  assert.equal(isValidIban("NL91ABNA04171643"), false);
  assert.equal(isValidIban(""), false);
});

test("no file for locked, unverified or empty statements", () => {
  const ok = statement([["2026-10-01", "5.00"]]);
  assert.equal(camtBlocker(ok), null);
  const locked = { ...ok, access: { ...ok.access, unlocked: false } };
  assert.equal(camtBlocker(locked), "LOCKED");
  for (const status of ["discrepancy", "unverifiable"] as const) {
    assert.equal(camtBlocker({ ...ok, status }), "NOT_VERIFIED");
    assert.throws(() => build({ ...ok, status }));
  }
  assert.equal(camtBlocker(statement([])), "NO_ROWS");
  assert.throws(() => buildCamt(ok, { iban: "NL91ABNA0417164301", currency: "EUR" }));
  assert.throws(() => buildCamt(ok, { iban: IBAN, currency: "" }));
});

test("a statement across New Year becomes one file per year, balances carried over", () => {
  const files = build(statement([["2025-12-30", "-30.00"], ["2025-12-31", "-90.00"], ["2026-01-02", "50.00"]]));
  assert.deepEqual(
    files.map((f) => [f.year, f.periodStart, f.periodEnd, f.opening, f.closing, f.rows]),
    [
      [2025, "2025-12-30", "2025-12-31", "100.00", "-20.00", 2],
      [2026, "2026-01-01", "2026-01-02", "-20.00", "30.00", 1],
    ],
  );
  assert.match(files[0].xml, /<Cd>CLBD<\/Cd><\/CdOrPrtry><\/Tp><Amt Ccy="EUR">20\.00<\/Amt><CdtDbtInd>DBIT/);
});

test("text is escaped, cleaned and split at 140 characters", () => {
  const [f] = build(statement([["2026-10-01", "5.00", `A&B <x> \u0007${"é😀".repeat(100)}`]]));
  assert.match(f.xml, /A&amp;B &lt;x&gt; é/);
  assert.match(f.xml, /<Nm>Bakker &amp; Zn &lt;BV&gt;<\/Nm>/);
  const parts = [...f.xml.matchAll(/<Ustrd>(.*?)<\/Ustrd>/g)].map((m) => m[1]);
  assert.equal(parts.length, 2);
  assert.ok(!f.xml.includes("\u0007"));
});

test("a file whose closing balance disagrees with the statement is refused", () => {
  const r = statement([["2026-10-01", "5.00"]]);
  r.summary.calculated_closing = "105.01";
  assert.throws(() => build(r), /closing balance/);
});
