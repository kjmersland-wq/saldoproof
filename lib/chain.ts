/**
 * Chain proof across consecutive statements of one account.
 *
 * Every statement is first verified on its own by the engine (row chain +
 * global reconciliation). The chain proof then checks what no single
 * statement can prove:
 *
 *   closing_balance[i] == opening_balance[i + 1]      (to the cent)
 *   period_end[i] + 1 day == period_start[i + 1]      (no missing days)
 *
 * plus one account and one currency throughout. A statement that was removed,
 * replaced or edited between months breaks the chain. The check runs in the
 * browser on the engine's JSON, so no extra data leaves the device.
 *
 * Pure module: no path aliases, so `node --test` can load it directly.
 */

import type { Money, VerifyResult } from "./types";

export type StatementStatus = VerifyResult["status"] | "failed";

export interface ChainInput {
  name: string;
  result: VerifyResult | null;
  /** Error code when the engine could not read the file. */
  error?: string | null;
}

export type LinkIssue =
  | "BALANCE_MISMATCH"
  | "BALANCE_UNKNOWN"
  | "GAP"
  | "OVERLAP"
  | "DUPLICATE"
  | "PERIOD_UNKNOWN"
  | "ACCOUNT_CHANGED"
  | "CURRENCY_CHANGED";

export interface ChainStatement {
  /** Position in the upload order. */
  input: number;
  name: string;
  result: VerifyResult;
  status: VerifyResult["status"];
  periodStart: string | null;
  periodEnd: string | null;
  opening: Money;
  closing: Money;
}

export interface ChainLink {
  /** Indexes into ChainReport.statements. */
  from: number;
  to: number;
  closing: Money;
  opening: Money;
  /** opening[to] − closing[from]; null when either balance is unknown. */
  diff: Money;
  balanceOk: boolean | null;
  /** First and last day that no uploaded statement covers (GAP), or the shared days (OVERLAP). */
  range: { from: string; to: string } | null;
  issues: LinkIssue[];
  ok: boolean;
}

export type ChainStatus = "verified" | "broken" | "incomplete";

export interface ChainReport {
  status: ChainStatus;
  statements: ChainStatement[];
  links: ChainLink[];
  failed: { input: number; name: string; error: string }[];
  iban: string | null;
  currency: string | null;
  periodStart: string | null;
  periodEnd: string | null;
  totals: {
    opening: Money;
    credits: string;
    debits: string;
    closing: Money;
    calculated: Money;
    discrepancy: Money;
  };
  counts: {
    statements: number;
    verified: number;
    discrepancies: number;
    unverifiable: number;
    failed: number;
    linksOk: number;
    balanceBreaks: number;
    gaps: number;
  };
}

// ------------------------------------------------------------ exact money

// BigInt() calls rather than `0n` literals: the project's tsconfig targets ES2017.
const ZERO = BigInt(0);
const HUNDRED = BigInt(100);

/** "1250.50" / "-3.4" -> cents as bigint. Engine values are canonical decimal strings. */
export function toCents(value: Money | undefined): bigint | null {
  if (value === null || value === undefined || value === "") return null;
  const m = /^(-?)(\d+)(?:\.(\d{1,2}))?$/.exec(value.trim());
  if (!m) return null;
  const cents = BigInt(m[2]) * HUNDRED + BigInt((m[3] ?? "0").padEnd(2, "0"));
  return m[1] ? -cents : cents;
}

export function fromCents(cents: bigint | null): Money {
  if (cents === null) return null;
  const neg = cents < ZERO;
  const abs = neg ? -cents : cents;
  const whole = abs / HUNDRED;
  const frac = (abs % HUNDRED).toString().padStart(2, "0");
  return `${neg ? "-" : ""}${whole}.${frac}`;
}

// ------------------------------------------------------------ dates

const DAY_MS = 86_400_000;

function dayNumber(iso: string): number {
  const [y, m, d] = iso.split("-").map(Number);
  return Math.round(Date.UTC(y, m - 1, d) / DAY_MS);
}

function isoFromDay(day: number): string {
  return new Date(day * DAY_MS).toISOString().slice(0, 10);
}

// ------------------------------------------------------------ chain

function normIban(iban: string | null | undefined): string | null {
  return iban ? iban.replace(/\s+/g, "").toUpperCase() : null;
}

function closingOf(r: VerifyResult): Money {
  return r.summary.stated_closing ?? r.summary.calculated_closing;
}

export function buildChain(inputs: ChainInput[]): ChainReport {
  const failed: ChainReport["failed"] = [];
  const parsed: ChainStatement[] = [];

  inputs.forEach((item, input) => {
    if (!item.result) {
      failed.push({ input, name: item.name, error: item.error ?? "generic" });
      return;
    }
    const r = item.result;
    parsed.push({
      input,
      name: item.name,
      result: r,
      status: r.status,
      periodStart: r.statement.period_start,
      periodEnd: r.statement.period_end ?? r.statement.period_start,
      opening: r.summary.opening_balance,
      closing: closingOf(r),
    });
  });

  // Chronological order; statements without a period keep upload order at the end.
  const statements = [...parsed].sort((a, b) => {
    if (a.periodStart && b.periodStart) {
      return a.periodStart.localeCompare(b.periodStart) || (a.periodEnd ?? "").localeCompare(b.periodEnd ?? "") || a.input - b.input;
    }
    if (a.periodStart) return -1;
    if (b.periodStart) return 1;
    return a.input - b.input;
  });

  const links: ChainLink[] = [];
  for (let i = 0; i + 1 < statements.length; i++) {
    const a = statements[i];
    const b = statements[i + 1];
    const issues: LinkIssue[] = [];

    const ibanA = normIban(a.result.statement.iban);
    const ibanB = normIban(b.result.statement.iban);
    if (ibanA && ibanB && ibanA !== ibanB) issues.push("ACCOUNT_CHANGED");
    const ccyA = a.result.statement.currency;
    const ccyB = b.result.statement.currency;
    if (ccyA && ccyB && ccyA !== ccyB) issues.push("CURRENCY_CHANGED");

    // The same period uploaded twice is not a hand-over between months: no balance to compare.
    const duplicate = !!a.periodStart && a.periodStart === b.periodStart && a.periodEnd === b.periodEnd;
    const closing = toCents(a.closing);
    const opening = toCents(b.opening);
    const diff = !duplicate && closing !== null && opening !== null ? opening - closing : null;
    const balanceOk = diff === null ? null : diff === ZERO;
    if (balanceOk === false) issues.push("BALANCE_MISMATCH");
    if (balanceOk === null && !duplicate) issues.push("BALANCE_UNKNOWN");

    let range: ChainLink["range"] = null;
    if (!a.periodEnd || !b.periodStart) {
      issues.push("PERIOD_UNKNOWN");
    } else if (duplicate) {
      issues.push("DUPLICATE");
      range = { from: b.periodStart, to: b.periodEnd ?? b.periodStart };
    } else {
      const end = dayNumber(a.periodEnd);
      const start = dayNumber(b.periodStart);
      if (start > end + 1) {
        issues.push("GAP");
        range = { from: isoFromDay(end + 1), to: isoFromDay(start - 1) };
      } else if (start <= end) {
        issues.push("OVERLAP");
        range = { from: b.periodStart, to: isoFromDay(Math.min(end, dayNumber(b.periodEnd ?? b.periodStart))) };
      }
    }

    links.push({
      from: i,
      to: i + 1,
      closing: a.closing,
      opening: b.opening,
      diff: fromCents(diff),
      balanceOk,
      range,
      issues,
      ok: issues.length === 0,
    });
  }

  // Totals over the whole chain: first opening + Σ credits − Σ debits vs last closing.
  let credits = ZERO;
  let debits = ZERO;
  for (const s of statements) {
    credits += toCents(s.result.summary.total_credits) ?? ZERO;
    debits += toCents(s.result.summary.total_debits) ?? ZERO;
  }
  const first = statements[0];
  const last = statements[statements.length - 1];
  const openingC = first ? toCents(first.opening) : null;
  const closingC = last ? toCents(last.closing) : null;
  const calculated = openingC !== null ? openingC + credits - debits : null;
  const discrepancy = calculated !== null && closingC !== null ? calculated - closingC : null;

  const ibans = new Set(statements.map((s) => normIban(s.result.statement.iban)).filter(Boolean));
  const currencies = new Set(statements.map((s) => s.result.statement.currency).filter(Boolean));

  const counts = {
    statements: statements.length,
    verified: statements.filter((s) => s.status === "verified").length,
    discrepancies: statements.filter((s) => s.status === "discrepancy").length,
    unverifiable: statements.filter((s) => s.status === "unverifiable").length,
    failed: failed.length,
    linksOk: links.filter((l) => l.ok).length,
    balanceBreaks: links.filter((l) => l.balanceOk === false).length,
    gaps: links.filter((l) => l.issues.includes("GAP")).length,
  };

  const hardBreak = links.some((l) =>
    l.issues.some((x) => x === "BALANCE_MISMATCH" || x === "ACCOUNT_CHANGED" || x === "CURRENCY_CHANGED"),
  );
  let status: ChainStatus;
  if (hardBreak || counts.discrepancies > 0) status = "broken";
  else if (statements.length < 2 || failed.length > 0 || counts.unverifiable > 0 || links.some((l) => !l.ok)) status = "incomplete";
  else status = "verified";

  return {
    status,
    statements,
    links,
    failed,
    iban: ibans.size === 1 ? [...ibans][0]! : null,
    currency: currencies.size === 1 ? [...currencies][0]! : null,
    periodStart: first?.periodStart ?? null,
    periodEnd: last?.periodEnd ?? null,
    totals: {
      opening: fromCents(openingC),
      credits: fromCents(credits)!,
      debits: fromCents(debits)!,
      closing: fromCents(closingC),
      calculated: fromCents(calculated),
      discrepancy: fromCents(discrepancy),
    },
    counts,
  };
}
