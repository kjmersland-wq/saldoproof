"use client";

import { Check, Lock, X } from "lucide-react";
import { useI18n } from "@/components/i18n/I18nProvider";
import { euDate, money } from "@/lib/format";
import { type Locale, plural, t } from "@/lib/i18n";
import type { LedgerRow, VerifyResult } from "@/lib/types";

const SKELETON_ROWS = 6;

export function LedgerTable({ result, onUnlock }: { result: VerifyResult; onUnlock: () => void }) {
  const { locale, dict } = useI18n();
  const l = dict.ledger;
  const ccy = result.statement.currency;
  const rows = result.transactions;
  const locked = result.access.locked_rows;
  const flagged = result.flagged_rows ?? [];

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold text-ink">{l.title}</h3>
          <p className="text-[12px] text-muted">
            {plural(locale, result.summary.transaction_count, l.transactions)} · {plural(locale, result.processing.pages, l.pages)} ·{" "}
            {l.provenNote}
          </p>
        </div>
        <RowStrip result={result} />
      </div>

      {/* Phones: one card per transaction, so amount, balance and proof stay on screen. */}
      <ul className="divide-y divide-line/70 md:hidden">
        {rows.map((r) => (
          <MobileRow key={r.index} r={r} ccy={ccy} locale={locale} labels={l} />
        ))}
        {flagged.length > 0 && (
          <>
            <li className="border-y border-crimson-line bg-crimson-soft/50 px-4 py-2 text-[11.5px] font-medium text-crimson">{l.outsidePreview}</li>
            {flagged.map((r) => (
              <MobileRow key={`f-${r.index}`} r={r} ccy={ccy} locale={locale} labels={l} />
            ))}
          </>
        )}
        {locked > 0 &&
          Array.from({ length: Math.min(SKELETON_ROWS, locked) }).map((_, i) => (
            <li key={`locked-${i}`} aria-hidden="true" className="px-4 py-3.5" style={{ opacity: 1 - i * 0.14 }}>
              <div className="flex items-center justify-between">
                <span className="num text-[11px] text-subtle">{String(rows.length + i + 1).padStart(2, "0")}</span>
                <Lock className="h-3.5 w-3.5 text-subtle" />
              </div>
              <span className="mt-2 block h-2.5 w-3/4 rounded-sm bg-line" />
              <div className="mt-2.5 flex justify-between">
                <span className="h-2.5 w-16 rounded-sm bg-line" />
                <span className="h-2.5 w-20 rounded-sm bg-line" />
              </div>
            </li>
          ))}
      </ul>

      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[860px] border-collapse text-[12.5px]">
          <thead>
            <tr className="border-b border-line bg-canvas/70 text-left text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
              <th className="w-12 py-2.5 pl-5 pr-2 font-semibold">#</th>
              <th className="w-28 px-3 py-2.5 font-semibold">{l.cols.date}</th>
              <th className="px-3 py-2.5 font-semibold">{l.cols.description}</th>
              <th className="w-36 px-3 py-2.5 font-semibold">{l.cols.reference}</th>
              <th className="w-32 px-3 py-2.5 text-right font-semibold">{l.cols.debit}</th>
              <th className="w-32 px-3 py-2.5 text-right font-semibold">{l.cols.credit}</th>
              <th className="w-36 px-3 py-2.5 text-right font-semibold">{l.cols.balance}</th>
              <th className="w-16 py-2.5 pl-2 pr-5 text-center font-semibold">{l.cols.proof}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <Row key={r.index} r={r} ccy={ccy} locale={locale} labels={l} />
            ))}

            {flagged.length > 0 && (
              <>
                <tr className="border-b border-crimson-line bg-crimson-soft/50">
                  <td colSpan={8} className="px-5 py-2 text-[11.5px] font-medium text-crimson">
                    {l.outsidePreview}
                  </td>
                </tr>
                {flagged.map((r) => (
                  <Row key={`f-${r.index}`} r={r} ccy={ccy} locale={locale} labels={l} />
                ))}
              </>
            )}

            {locked > 0 &&
              Array.from({ length: Math.min(SKELETON_ROWS, locked) }).map((_, i) => (
                <tr key={`locked-${i}`} aria-hidden="true" className="border-b border-line/70" style={{ opacity: 1 - i * 0.14 }}>
                  <td className="num py-3 pl-5 pr-2 text-[11px] text-subtle">{String(rows.length + i + 1).padStart(2, "0")}</td>
                  {[18, 64, 24, 16, 16, 20].map((w, j) => (
                    <td key={j} className={`px-3 py-3 ${j >= 3 ? "text-right" : ""}`}>
                      <span className="inline-block h-2.5 rounded-sm bg-line" style={{ width: `${w * 1.6}px` }} />
                    </td>
                  ))}
                  <td className="py-3 pl-2 pr-5 text-center">
                    <Lock className="mx-auto h-3.5 w-3.5 text-subtle" />
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {locked > 0 && (
        <div className="relative -mt-28 bg-gradient-to-b md:-mt-24 from-transparent via-surface/95 to-surface px-5 pb-6 pt-16 text-center">
          <div className="mx-auto max-w-md">
            <p className="text-[14px] font-semibold text-ink">{plural(locale, locked, l.moreRows)}</p>
            <p className="mt-1 text-[12.5px] text-muted">{t(l.moreRowsBody, { total: result.summary.transaction_count })}</p>
            <button
              type="button"
              onClick={onUnlock}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-navy px-4 py-2.5 text-[13px] font-semibold text-white shadow-sm transition-colors hover:bg-navy-hover"
            >
              <Lock className="h-3.5 w-3.5" /> {l.unlock}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

type Labels = ReturnType<typeof useI18n>["dict"]["ledger"];

function Row({ r, ccy, locale, labels }: { r: LedgerRow; ccy: string | null; locale: Locale; labels: Labels }) {
  const bad = r.row_verified === false;
  return (
    <tr className={`border-b border-line/70 align-top transition-colors ${bad ? "bg-crimson-soft/80" : "hover:bg-canvas"}`}>
      <td className="num py-2.5 pl-5 pr-2 text-[11px] text-subtle">{String(r.index).padStart(2, "0")}</td>
      <td className="num whitespace-nowrap px-3 py-2.5 text-ink-soft">{euDate(r.date, locale)}</td>
      <td className="px-3 py-2.5 text-ink">
        <span className="line-clamp-2">{r.description}</span>
        {bad && (
          <span className="num mt-1 block text-[11px] text-crimson">
            {t(labels.expected, { value: money(r.expected_balance, ccy), diff: money(r.row_diff, ccy, { signed: true }) })}
          </span>
        )}
      </td>
      <td className="num truncate px-3 py-2.5 text-[11.5px] text-muted">{r.reference || "—"}</td>
      <td className="num whitespace-nowrap px-3 py-2.5 text-right text-ink">{r.debit ? money(r.debit, ccy) : ""}</td>
      <td className="num whitespace-nowrap px-3 py-2.5 text-right text-ink">{r.credit ? money(r.credit, ccy) : ""}</td>
      <td className={`num whitespace-nowrap px-3 py-2.5 text-right font-medium ${bad ? "text-crimson" : "text-ink"}`}>{money(r.balance, ccy)}</td>
      <td className="py-2.5 pl-2 pr-5 text-center">
        <ProofMark r={r} labels={labels} />
      </td>
    </tr>
  );
}

function ProofMark({ r, labels }: { r: LedgerRow; labels: Labels }) {
  if (r.row_verified === null)
    return (
      <span className="text-[11px] text-subtle" title={labels.noBalance}>
        —
      </span>
    );
  return r.row_verified ? (
    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-proof-soft text-proof" title={labels.rowVerified}>
      <Check className="h-3 w-3" strokeWidth={3} />
    </span>
  ) : (
    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-crimson text-white" title={labels.rowMismatch}>
      <X className="h-3 w-3" strokeWidth={3} />
    </span>
  );
}

function MobileRow({ r, ccy, locale, labels }: { r: LedgerRow; ccy: string | null; locale: Locale; labels: Labels }) {
  const bad = r.row_verified === false;
  const isDebit = Boolean(r.debit);
  const value = r.debit ?? r.credit;
  return (
    <li className={`px-4 py-3.5 ${bad ? "bg-crimson-soft/80" : ""}`}>
      <div className="flex items-center justify-between gap-3">
        <span className="num text-[11.5px] text-muted">
          <span className="text-subtle">{String(r.index).padStart(2, "0")}</span>
          <span className="mx-1.5 text-line-strong">·</span>
          {euDate(r.date, locale)}
        </span>
        <ProofMark r={r} labels={labels} />
      </div>
      <p className="mt-1.5 text-[13.5px] leading-snug text-ink">{r.description}</p>
      {r.reference && <p className="num mt-0.5 truncate text-[11px] text-subtle">{r.reference}</p>}
      {bad && (
        <p className="num mt-1.5 text-[11.5px] text-crimson">
          {t(labels.expected, { value: money(r.expected_balance, ccy), diff: money(r.row_diff, ccy, { signed: true }) })}
        </p>
      )}
      <div className="mt-2.5 flex items-end justify-between gap-4">
        <div className="min-w-0">
          <span className="block text-[10px] font-semibold uppercase tracking-[0.08em] text-subtle">
            {isDebit ? labels.cols.debit : labels.cols.credit}
          </span>
          <span className="num text-[13.5px] text-ink">{value ? `${isDebit ? "−" : "+"}${money(value, ccy)}` : "—"}</span>
        </div>
        <div className="min-w-0 text-right">
          <span className="block text-[10px] font-semibold uppercase tracking-[0.08em] text-subtle">{labels.cols.balance}</span>
          <span className={`num text-[13.5px] font-medium ${bad ? "text-crimson" : "text-ink"}`}>{money(r.balance, ccy)}</span>
        </div>
      </div>
    </li>
  );
}

/** One tick per row: the whole statement's proof at a glance, including locked rows. */
function RowStrip({ result }: { result: VerifyResult }) {
  const { dict } = useI18n();
  const visible = result.access.visible_rows;
  return (
    <div className="flex items-center gap-3">
      <div className="flex max-w-[280px] flex-wrap gap-[3px]" aria-label={dict.ledger.stripLabel}>
        {result.row_checks.map((c) => (
          <span
            key={c.index}
            title={`#${c.index}: ${c.ok === null ? dict.ledger.noBalance : c.ok ? dict.ledger.rowVerified : dict.ledger.rowMismatch}`}
            className={`h-3 w-[5px] rounded-[1.5px] ${
              c.ok === false ? "bg-crimson" : c.ok ? (c.index <= visible ? "bg-proof" : "bg-proof/45") : "bg-line-strong"
            }`}
          />
        ))}
      </div>
      <span className="num whitespace-nowrap text-[11.5px] text-muted">
        {result.summary.rows_verified}/{result.summary.transaction_count}
      </span>
    </div>
  );
}
