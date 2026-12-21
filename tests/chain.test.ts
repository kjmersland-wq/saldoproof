/** Chain proof tests — run with `npm run test:chain` (node --test, native type stripping). */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { buildChain, fromCents, toCents } from "../lib/chain.ts";
import type { VerifyResult } from "../lib/types.ts";

const load = (code: string): VerifyResult =>
  JSON.parse(readFileSync(new URL(`../public/samples/statement-${code}.result.json`, import.meta.url), "utf8"));

const oct = () => load("nok");
const nov = () => load("nok-2026-11");
const dec = () => load("nok-2026-12");
const input = (...rs: VerifyResult[]) => rs.map((result, i) => ({ name: `s${i}.pdf`, result }));

test("exact cent arithmetic", () => {
  assert.equal(toCents("1042617.91"), BigInt(104261791));
  assert.equal(toCents("-3.4"), BigInt(-340));
  assert.equal(toCents("7"), BigInt(700));
  assert.equal(toCents(null), null);
  assert.equal(toCents("1,5"), null);
  assert.equal(fromCents(BigInt(-5)), "-0.05");
  assert.equal(fromCents(BigInt(104261791)), "1042617.91");
});

test("three consecutive months verify, in any upload order", () => {
  const r = buildChain(input(dec(), oct(), nov()));
  assert.equal(r.status, "verified");
  assert.deepEqual(r.statements.map((s) => s.periodStart), ["2026-10-01", "2026-11-01", "2026-12-01"]);
  assert.equal(r.links.length, 2);
  assert.ok(r.links.every((l) => l.ok && l.diff === "0.00"));
  assert.equal(r.periodStart, "2026-10-01");
  assert.equal(r.periodEnd, "2026-12-31");
  assert.equal(r.totals.opening, "284512.40");
  assert.equal(r.totals.closing, "3586340.54");
  assert.equal(r.totals.discrepancy, "0.00");
  assert.equal(r.iban, "NO9386011117947");
});

test("a missing month is reported as a gap with the exact days", () => {
  const r = buildChain(input(oct(), dec()));
  assert.equal(r.status, "broken"); // Oct closing ≠ Dec opening as well
  const l = r.links[0];
  assert.ok(l.issues.includes("GAP"));
  assert.ok(l.issues.includes("BALANCE_MISMATCH"));
  assert.deepEqual(l.range, { from: "2026-11-01", to: "2026-11-30" });
  assert.equal(l.diff, "1179067.88");
});

test("an altered opening balance breaks the chain", () => {
  const n = nov();
  n.summary.opening_balance = "1042671.91";
  const r = buildChain(input(oct(), n));
  assert.equal(r.status, "broken");
  assert.equal(r.links[0].balanceOk, false);
  assert.equal(r.links[0].diff, "54.00");
});

test("a statement with its own discrepancy breaks the chain", () => {
  const r = buildChain(input(load("nok-tampered"), nov()));
  assert.equal(r.status, "broken");
  assert.equal(r.counts.discrepancies, 1);
});

test("different accounts and duplicates are flagged", () => {
  const other = nov();
  other.statement.iban = "NO1234567890123";
  assert.ok(buildChain(input(oct(), other)).links[0].issues.includes("ACCOUNT_CHANGED"));
  const dup = buildChain(input(oct(), oct()));
  assert.ok(dup.links[0].issues.includes("DUPLICATE"));
  assert.equal(dup.status, "incomplete");
});

test("unreadable files and missing periods make the chain incomplete", () => {
  const r = buildChain([...input(oct(), nov()), { name: "scan.pdf", result: null, error: "NO_TEXT_LAYER" }]);
  assert.equal(r.status, "incomplete");
  assert.deepEqual(r.failed, [{ input: 2, name: "scan.pdf", error: "NO_TEXT_LAYER" }]);

  const n = nov();
  n.statement.period_start = null;
  n.statement.period_end = null;
  const p = buildChain(input(n, oct()));
  assert.equal(p.statements[1].name, "s0.pdf"); // undated statement sorts last
  assert.ok(p.links[0].issues.includes("PERIOD_UNKNOWN"));
  assert.equal(p.status, "incomplete");
});

test("overlapping periods are flagged", () => {
  const n = nov();
  n.statement.period_start = "2026-10-25";
  const r = buildChain(input(oct(), n));
  assert.ok(r.links[0].issues.includes("OVERLAP"));
  assert.deepEqual(r.links[0].range, { from: "2026-10-25", to: "2026-10-31" });
});
