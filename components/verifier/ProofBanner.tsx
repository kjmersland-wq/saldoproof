"use client";

import { AlertOctagon, CircleHelp, ShieldCheck } from "lucide-react";
import { useI18n } from "@/components/i18n/I18nProvider";
import { euDate, isZero, money } from "@/lib/format";
import { plural, t } from "@/lib/i18n";
import type { VerifyResult } from "@/lib/types";

export function ProofBanner({ result }: { result: VerifyResult }) {
  const { locale, dict } = useI18n();
  const p = dict.proof;
  const s = result.summary;
  const ccy = result.statement.currency;
  const verified = result.status === "verified";
  const discrepancy = result.status === "discrepancy";
  const source = (k: string | null) => (k ? (p.sources as Record<string, string>)[k] : undefined);

  const cells: { key: string; label: string; value: string | null; op?: string; hint?: string; strong?: boolean }[] = [
    { key: "opening", label: p.opening, value: s.opening_balance, hint: source(s.opening_source) },
    { key: "credits", label: `${p.credits} · ${s.credit_count}`, value: s.total_credits, op: "+" },
    { key: "debits", label: `${p.debits} · ${s.debit_count}`, value: s.total_debits, op: "−" },
    { key: "calculated", label: p.calculated, value: s.calculated_closing, op: "=", strong: true },
    { key: "stated", label: p.stated, value: s.stated_closing, op: "vs", hint: source(s.closing_source) },
    { key: "discrepancy", label: p.discrepancy, value: s.discrepancy, op: "Δ", strong: true },
  ];

  const seal = verified
    ? t(p.sealVerified, { drift: money(s.discrepancy ?? "0", ccy) })
    : discrepancy
      ? t(p.sealDiscrepancy, { drift: money(s.discrepancy, ccy, { signed: true }) })
      : p.sealUnverifiable;
  const sub = verified
    ? t(p.subVerified, { ok: s.rows_verified, total: s.transaction_count })
    : discrepancy
      ? plural(locale, s.rows_failed, p.subDiscrepancy)
      : p.subUnverifiable;

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
      <div
        className={`flex flex-col gap-3 border-b px-6 py-4 sm:flex-row sm:items-center sm:justify-between ${
          verified ? "border-proof-line bg-proof-soft" : discrepancy ? "border-crimson-line bg-crimson-soft" : "border-amber-line bg-amber-soft"
        }`}
      >
        <div className="flex items-center gap-3">
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white shadow-sm ${
              verified ? "bg-proof" : discrepancy ? "bg-crimson" : "bg-amber"
            }`}
          >
            {verified ? (
              <ShieldCheck className="h-5 w-5" strokeWidth={2} />
            ) : discrepancy ? (
              <AlertOctagon className="h-5 w-5" strokeWidth={2} />
            ) : (
              <CircleHelp className="h-5 w-5" strokeWidth={2} />
            )}
          </span>
          <div>
            <p className={`num text-[13px] font-semibold tracking-[0.08em] ${verified ? "text-proof-ink" : discrepancy ? "text-crimson" : "text-amber"}`}>
              {seal}
            </p>
            <p className="mt-0.5 text-[12.5px] text-ink-soft">{sub}</p>
          </div>
        </div>
        <div className="num shrink-0 text-right text-[11px] leading-relaxed text-muted">
          {result.statement.currency ?? "—"} · {euDate(result.statement.period_start, locale)} – {euDate(result.statement.period_end, locale)}
          <br />
          {p.tolerance} &lt; {money(s.tolerance, ccy)} · {result.engine.name} v{result.engine.version}
        </div>
      </div>

      <dl className="grid grid-cols-2 divide-line sm:grid-cols-3 lg:grid-cols-6 lg:divide-x">
        {cells.map((c) => {
          const isDelta = c.key === "discrepancy";
          const bad = isDelta && c.value !== null && !isZero(c.value);
          return (
            <div key={c.key} className="relative border-b border-line px-5 py-4 lg:border-b-0">
              <dt className="flex items-center gap-1.5 text-[11.5px] font-medium text-muted">
                {c.op && <span className="num text-[11px] text-subtle">{c.op}</span>}
                {c.label}
              </dt>
              <dd
                className={`num mt-1.5 text-[17px] font-semibold tracking-tight sm:text-[18px] ${
                  bad ? "text-crimson" : isDelta && verified ? "text-proof" : c.strong ? "text-ink" : "text-ink-soft"
                }`}
              >
                {money(c.value, ccy, { signed: isDelta && !isZero(c.value) })}
              </dd>
              {c.hint && <p className="mt-1 text-[10.5px] text-subtle">{c.hint}</p>}
            </div>
          );
        })}
      </dl>
    </div>
  );
}
