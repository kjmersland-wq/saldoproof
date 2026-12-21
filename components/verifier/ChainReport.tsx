"use client";

import { AlertOctagon, AlertTriangle, ArrowDown, CircleHelp, FileX2, Link2, Lock, RotateCcw, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { useI18n } from "@/components/i18n/I18nProvider";
import type { ChainLink, ChainReport as Report, ChainStatement, LinkIssue } from "@/lib/chain";
import { euDate, formatIban, isZero, money } from "@/lib/format";
import { plural, t } from "@/lib/i18n";

const HARD: LinkIssue[] = ["BALANCE_MISMATCH", "ACCOUNT_CHANGED", "CURRENCY_CHANGED"];

interface Props {
  report: Report;
  selected: number | null;
  onToggle: (index: number) => void;
  onReset: () => void;
}

export function ChainReport({ report, selected, onToggle, onReset }: Props) {
  const { locale, dict } = useI18n();
  const c = dict.chain;
  const ccy = report.currency;
  const verified = report.status === "verified";
  const broken = report.status === "broken";
  const holder = report.statements.find((s) => s.result.statement.account_holder)?.result.statement.account_holder;
  const errors = dict.errors as Record<string, string>;

  const seal = verified ? c.sealVerified : broken ? c.sealBroken : c.sealIncomplete;
  const sub = verified ? c.subVerified : broken ? c.subBroken : c.subIncomplete;
  const tot = report.totals;
  const cells = [
    { key: "opening", label: c.opening, value: tot.opening },
    { key: "credits", label: c.credits, value: tot.credits, op: "+" },
    { key: "debits", label: c.debits, value: tot.debits, op: "−" },
    { key: "calculated", label: c.calculated, value: tot.calculated, op: "=", strong: true },
    { key: "closing", label: c.closing, value: tot.closing, op: "vs" },
    { key: "discrepancy", label: c.discrepancy, value: tot.discrepancy, op: "Δ", strong: true },
  ];

  return (
    <section aria-label={c.eyebrow} className="animate-rise space-y-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            {c.eyebrow} · {plural(locale, report.counts.statements, c.statements)}
          </p>
          <h2 className="mt-1 text-[22px] font-semibold tracking-[-0.02em] text-ink">
            {holder ?? plural(locale, report.counts.statements, c.statements)}
          </h2>
          <dl className="mt-2 flex flex-wrap gap-x-6 gap-y-1.5 text-[12.5px]">
            <Meta label={dict.report.iban}>
              <span className="num">{formatIban(report.iban)}</span>
            </Meta>
            <Meta label={dict.report.currency}>
              <span className="num">{ccy ?? "—"}</span>
            </Meta>
            <Meta label={dict.report.period}>
              <span className="num">
                {euDate(report.periodStart, locale)} – {euDate(report.periodEnd, locale)}
              </span>
            </Meta>
          </dl>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-lg border border-line bg-surface px-3 py-2 text-[12.5px] font-medium text-ink-soft shadow-sm transition-colors hover:border-line-strong hover:text-ink lg:self-auto"
        >
          <RotateCcw className="h-3.5 w-3.5" /> {c.again}
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
        <div
          className={`flex items-center gap-3 border-b px-6 py-4 ${
            verified ? "border-proof-line bg-proof-soft" : broken ? "border-crimson-line bg-crimson-soft" : "border-amber-line bg-amber-soft"
          }`}
        >
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white shadow-sm ${
              verified ? "bg-proof" : broken ? "bg-crimson" : "bg-amber"
            }`}
          >
            {verified ? <ShieldCheck className="h-5 w-5" /> : broken ? <AlertOctagon className="h-5 w-5" /> : <CircleHelp className="h-5 w-5" />}
          </span>
          <div className="min-w-0">
            <p className={`num text-[13px] font-semibold tracking-[0.08em] ${verified ? "text-proof-ink" : broken ? "text-crimson" : "text-amber"}`}>
              {seal}
            </p>
            <p className="mt-0.5 text-[12.5px] text-ink-soft">{sub}</p>
          </div>
        </div>
        <dl className="grid grid-cols-2 divide-line sm:grid-cols-3 lg:grid-cols-6 lg:divide-x">
          {cells.map((cell) => {
            const isDelta = cell.key === "discrepancy";
            const bad = isDelta && cell.value !== null && !isZero(cell.value);
            return (
              <div key={cell.key} className="border-b border-line px-5 py-4 lg:border-b-0">
                <dt className="flex items-center gap-1.5 text-[11.5px] font-medium text-muted">
                  {cell.op && <span className="num text-[11px] text-subtle">{cell.op}</span>}
                  {cell.label}
                </dt>
                <dd
                  className={`num mt-1.5 text-[17px] font-semibold tracking-tight sm:text-[18px] ${
                    bad ? "text-crimson" : isDelta && verified ? "text-proof" : cell.strong ? "text-ink" : "text-ink-soft"
                  }`}
                >
                  {money(cell.value, ccy, { signed: isDelta && !isZero(cell.value) })}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>

      <ol className="rounded-2xl border border-line bg-surface p-3 shadow-card sm:p-4">
        {report.statements.map((s, i) => (
          <li key={`${s.input}-${s.name}`}>
            {statementRow(s, selected === i, () => onToggle(i))}
            {report.links[i] && linkRow(report.links[i])}
          </li>
        ))}
      </ol>

      {report.failed.length > 0 && (
        <div className="rounded-xl border border-crimson-line bg-crimson-soft px-5 py-4">
          <p className="flex items-center gap-2 text-[13px] font-semibold text-crimson">
            <FileX2 className="h-4 w-4" /> {c.failedTitle}
          </p>
          <ul className="mt-2 space-y-1 text-[12.5px] text-ink-soft">
            {report.failed.map((f) => (
              <li key={`${f.input}-${f.name}`} className="break-words">
                <span className="num font-medium text-ink">{f.name}</span> · {errors[f.error] ?? errors.generic}
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="flex items-start gap-2 text-[11.5px] leading-relaxed text-muted">
        <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        {c.note}
      </p>
    </section>
  );

  function statementRow(s: ChainStatement, open: boolean, toggle: () => void) {
    const tone =
      s.status === "verified"
        ? "border-proof-line bg-proof-soft text-proof-ink"
        : s.status === "discrepancy"
          ? "border-crimson-line bg-crimson-soft text-crimson"
          : "border-amber-line bg-amber-soft text-amber";
    const sc = s.result.statement.currency ?? ccy;
    return (
      <div className={`rounded-xl border px-4 py-3 transition-colors ${open ? "border-ink bg-canvas" : "border-line"}`}>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="num text-[13.5px] font-semibold text-ink">
              {s.periodStart ? `${euDate(s.periodStart, locale)} – ${euDate(s.periodEnd, locale)}` : c.noPeriod}
            </p>
            <p className="truncate text-[11.5px] text-muted" title={s.name}>
              {s.name}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="num text-[12.5px] text-ink-soft">
              {money(s.opening, sc)} → <span className="font-semibold text-ink">{money(s.closing, sc)}</span>
            </span>
            <span className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold ${tone}`}>{c.status[s.status]}</span>
            <button
              type="button"
              onClick={toggle}
              aria-expanded={open}
              className="rounded-md border border-line bg-surface px-2.5 py-1 text-[11.5px] font-medium text-ink-soft shadow-sm transition-colors hover:border-ink hover:text-ink"
            >
              {open ? c.close : c.open}
            </button>
          </div>
        </div>
      </div>
    );
  }

  function linkRow(link: ChainLink) {
    const currency = ccy;
    const hard = link.issues.some((x) => HARD.includes(x));
    const Icon = link.ok ? Link2 : hard ? AlertOctagon : AlertTriangle;
    const tone = link.ok ? "text-proof" : hard ? "text-crimson" : "text-amber";
    const from = report.statements[link.from].result.statement;
    const to = report.statements[link.to].result.statement;
    const vars = {
      closing: money(link.closing, currency),
      opening: money(link.opening, currency),
      diff: money(link.diff, currency, { signed: true }),
    };
    const text = (issue: LinkIssue) => {
      const range: Record<string, string> = link.range ? { from: euDate(link.range.from, locale), to: euDate(link.range.to, locale) } : {};
      if (issue === "ACCOUNT_CHANGED") return t(c.issues[issue], { from: formatIban(from.iban), to: formatIban(to.iban) });
      if (issue === "CURRENCY_CHANGED") return t(c.issues[issue], { from: from.currency ?? "—", to: to.currency ?? "—" });
      return t(c.issues[issue], { ...vars, ...range });
    };
    return (
      <div className="flex items-stretch gap-3 py-1.5 pl-5">
        <div className="flex w-4 shrink-0 flex-col items-center">
          <span className={`w-px flex-1 ${link.ok ? "bg-proof-line" : hard ? "bg-crimson-line" : "bg-amber-line"}`} />
          <ArrowDown className={`h-3 w-3 ${tone}`} />
        </div>
        <ul className="min-w-0 space-y-0.5 py-1 text-[12px]">
          {link.ok ? (
            <li className={`num flex items-start gap-1.5 ${tone}`}>
              <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {t(c.linkOk, vars)}
            </li>
          ) : (
            link.issues.map((issue) => (
              <li key={issue} className={`flex items-start gap-1.5 ${HARD.includes(issue) ? "text-crimson" : "text-amber"}`}>
                <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0" /> <span className="num break-words">{text(issue)}</span>
              </li>
            ))
          )}
        </ul>
      </div>
    );
  }
}

function Meta({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-2">
      <dt className="text-muted">{label}</dt>
      <dd className="flex items-center text-ink">{children}</dd>
    </div>
  );
}
