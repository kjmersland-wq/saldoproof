/**
 * CAMT.053 export (ISO 20022 BankToCustomerStatementV02, camt.053.001.02).
 *
 * Accounting programs such as Exact Online, Moneybird and Odoo import bank
 * statements in this format. The file is assembled in the browser from the
 * verified rows; nothing is sent to a server.
 *
 * A file is only built for a complete statement whose balances add up, so an
 * unread or altered row can never reach the ledger unnoticed. One file covers
 * at most one calendar year, because Exact Online rejects longer ones.
 *
 * Pure module: explicit .ts import, so `node --test` can load it directly.
 */

import { fromCents, toCents } from "./chain.ts";
import type { LedgerRow, VerifyResult } from "./types";

export const CAMT_NAMESPACE = "urn:iso:std:iso:20022:tech:xsd:camt.053.001.02";
export const CAMT_CURRENCIES = ["EUR", "NOK", "SEK", "DKK", "PLN", "CHF", "GBP", "USD", "ISK", "CZK", "HUF"];

/** Why no file can be made, or null when the statement qualifies. */
export type CamtBlocker = "LOCKED" | "NOT_VERIFIED" | "NO_ROWS";

export interface CamtFile {
  year: number;
  periodStart: string;
  periodEnd: string;
  opening: string;
  closing: string;
  rows: number;
  xml: string;
}

const ZERO = BigInt(0);

// Same table as IBAN_LENGTHS in api/_engine/statement.py.
const IBAN_LENGTHS: Record<string, number> = {
  NO: 15, SE: 24, DK: 18, FI: 18, IS: 26, DE: 22, AT: 20, CH: 21, PL: 28, FR: 27, NL: 18, BE: 16, ES: 24, IT: 27,
  GB: 22, IE: 22, LU: 20, PT: 25, EE: 20, LV: 21, LT: 20, CZ: 24, SK: 24, HU: 28,
};

export function compactIban(input: string): string {
  return input.replace(/\s+/g, "").toUpperCase();
}

/** ISO 13616: country length (where known) and mod-97 checksum. */
export function isValidIban(input: string): boolean {
  const iban = compactIban(input);
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/.test(iban)) return false;
  const length = IBAN_LENGTHS[iban.slice(0, 2)];
  if (length && iban.length !== length) return false;
  let rest = 0;
  for (const ch of iban.slice(4) + iban.slice(0, 4)) {
    for (const digit of String(parseInt(ch, 36))) rest = (rest * 10 + Number(digit)) % 97;
  }
  return rest === 1;
}

export function camtBlocker(result: VerifyResult): CamtBlocker | null {
  if (!result.access.unlocked || result.access.locked_rows > 0) return "LOCKED";
  if (result.status !== "verified" || result.summary.opening_balance === null) return "NOT_VERIFIED";
  if (result.transactions.length === 0) return "NO_ROWS";
  return null;
}

// ------------------------------------------------------------ XML helpers

/** Drops characters XML 1.0 forbids, collapses whitespace. */
function clean(s: string): string {
  return s
    .replace(/[^\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function esc(s: string): string {
  return s.replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" })[c]!);
}

/** Pieces of at most `max` characters, never splitting a surrogate pair. */
function chunks(s: string, max: number): string[] {
  const chars = Array.from(s);
  const out: string[] = [];
  for (let i = 0; i < chars.length; i += max) {
    const piece = chars.slice(i, i + max).join("").trim();
    if (piece) out.push(piece);
  }
  return out;
}

function amount(cents: bigint, currency: string): string {
  const abs = cents < ZERO ? -cents : cents;
  return `<Amt Ccy="${currency}">${fromCents(abs)}</Amt><CdtDbtInd>${cents < ZERO ? "DBIT" : "CRDT"}</CdtDbtInd>`;
}

function balance(code: "OPBD" | "CLBD", cents: bigint, currency: string, day: string): string {
  return `<Bal><Tp><CdOrPrtry><Cd>${code}</Cd></CdOrPrtry></Tp>${amount(cents, currency)}<Dt><Dt>${day}</Dt></Dt></Bal>`;
}

function rowCents(row: LedgerRow): bigint {
  const cents = toCents(row.amount);
  if (cents === null) throw new Error(`Row ${row.index} has no readable amount.`);
  return cents;
}

function entry(row: LedgerRow, position: number, currency: string): string {
  const text = clean(`${row.description} ${row.reference}`);
  const remittance = chunks(text, 140).map((c) => `<Ustrd>${esc(c)}</Ustrd>`).join("");
  return (
    `<Ntry><NtryRef>${position}</NtryRef>${amount(rowCents(row), currency)}<Sts>BOOK</Sts>` +
    `<BookgDt><Dt>${row.date}</Dt></BookgDt><ValDt><Dt>${row.value_date ?? row.date}</Dt></ValDt>` +
    // PDFs don't state a transaction code; NTAV is ISO 20022 for "not available".
    `<BkTxCd><Domn><Cd>PMNT</Cd><Fmly><Cd>NTAV</Cd><SubFmlyCd>NTAV</SubFmlyCd></Fmly></Domn></BkTxCd>` +
    `<NtryDtls><TxDtls><Refs><EndToEndId>NOTPROVIDED</EndToEndId></Refs>` +
    (remittance ? `<RmtInf>${remittance}</RmtInf>` : "") +
    `</TxDtls></NtryDtls></Ntry>`
  );
}

// ------------------------------------------------------------ files

export interface CamtOptions {
  /** Confirmed by the user: the engine may have picked up a counterparty's IBAN. */
  iban: string;
  currency: string;
  createdAt?: Date;
}

/** One file per calendar year. Throws when the statement or the options don't qualify. */
export function buildCamt(result: VerifyResult, { iban: rawIban, currency, createdAt = new Date() }: CamtOptions): CamtFile[] {
  const blocker = camtBlocker(result);
  if (blocker) throw new Error(`CAMT.053 blocked: ${blocker}`);
  if (!isValidIban(rawIban)) throw new Error("CAMT.053 blocked: invalid IBAN");
  if (!/^[A-Z]{3}$/.test(currency)) throw new Error("CAMT.053 blocked: invalid currency");

  const iban = compactIban(rawIban);
  const created = createdAt.toISOString().slice(0, 19) + "Z";
  const holder = chunks(clean(result.statement.account_holder ?? ""), 70)[0];

  const days = result.transactions.map((r) => r.date).sort();
  const first = [days[0], result.statement.period_start ?? days[0]].sort()[0];
  const last = [days[days.length - 1], result.statement.period_end ?? days[days.length - 1]].sort()[1];
  const years = [...new Set(days.map((d) => Number(d.slice(0, 4))))];

  let opening = toCents(result.summary.opening_balance)!;
  const files = years.map((year, i): CamtFile => {
    const rows = result.transactions.filter((r) => Number(r.date.slice(0, 4)) === year);
    const closing = rows.reduce((sum, r) => sum + rowCents(r), opening);
    const from = first > `${year}-01-01` ? first : `${year}-01-01`;
    const to = last < `${year}-12-31` ? last : `${year}-12-31`;
    // Same statement, same id: lets the importer recognise a file it has already read.
    const id = `SP-${iban.slice(-10)}-${from.replace(/-/g, "")}-${to.slice(2).replace(/-/g, "")}`;
    const xml =
      `<?xml version="1.0" encoding="UTF-8"?>\n<Document xmlns="${CAMT_NAMESPACE}"><BkToCstmrStmt>` +
      `<GrpHdr><MsgId>${id}</MsgId><CreDtTm>${created}</CreDtTm></GrpHdr>` +
      `<Stmt><Id>${id}</Id><CreDtTm>${created}</CreDtTm>` +
      `<FrToDt><FrDtTm>${from}T00:00:00</FrDtTm><ToDtTm>${to}T23:59:59</ToDtTm></FrToDt>` +
      `<Acct><Id><IBAN>${iban}</IBAN></Id><Ccy>${currency}</Ccy>${holder ? `<Ownr><Nm>${esc(holder)}</Nm></Ownr>` : ""}</Acct>` +
      balance("OPBD", opening, currency, from) +
      balance("CLBD", closing, currency, to) +
      rows.map((r, n) => entry(r, n + 1, currency)).join("") +
      `<AddtlStmtInf>Converted from a PDF statement by SaldoProof. Not issued by the bank.</AddtlStmtInf>` +
      `</Stmt></BkToCstmrStmt></Document>\n`;
    const file = {
      year, periodStart: from, periodEnd: to, opening: fromCents(opening)!, closing: fromCents(closing)!, rows: rows.length, xml,
    };
    opening = closing;
    if (i === years.length - 1 && closing !== toCents(result.summary.calculated_closing)) {
      throw new Error("CAMT.053 blocked: closing balance does not match the statement");
    }
    return file;
  });
  return files;
}

// ------------------------------------------------------------ hidden release

let enabled = false;

/**
 * The export stays hidden until a file has been imported in a real Exact Online
 * account. Open the site with `?camt=1` to test it; the switch lives in this
 * tab's memory only, so it survives a language change but not a reload.
 */
export function camtEnabled(): boolean {
  if (typeof window !== "undefined" && new URLSearchParams(window.location.search).get("camt") === "1") enabled = true;
  return enabled;
}
