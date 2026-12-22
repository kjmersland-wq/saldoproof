"use client";

import { AlertTriangle, BadgeCheck, Download, FileSpreadsheet, Info, Lock, RotateCcw, XCircle } from "lucide-react";
import type { ReactNode } from "react";
import { useI18n } from "@/components/i18n/I18nProvider";
import { camtEnabled } from "@/lib/camt";
import { buildCsv, buildXlsx, download, exportName } from "@/lib/export";
import { euDate, formatIban } from "@/lib/format";
import { plural, t } from "@/lib/i18n";
import type { EngineWarning, VerifyResult } from "@/lib/types";
import { CamtExport } from "./CamtExport";
import { LedgerTable } from "./LedgerTable";
import { ProofBanner } from "./ProofBanner";

interface Props {
  result: VerifyResult;
  filename: string;
  onUnlock: () => void;
  onReset: () => void;
}

export function Dashboard({ result, filename, onUnlock, onReset }: Props) {
  const { locale, dict } = useI18n();
  const r = dict.report;
  const st = result.statement;
  const unlocked = result.access.unlocked;
  const scope = unlocked ? "full" : "preview";
  const ff = result.first_failure;
  const diagnosis = ff?.diagnosis_code ? (dict.proof.diagnoses as Record<string, string>)[ff.diagnosis_code] ?? ff.diagnosis : ff?.diagnosis;

  return (
    <section aria-label={r.eyebrow} className="animate-rise space-y-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">{r.eyebrow}</p>
          <h2 className="mt-1 text-[22px] font-semibold tracking-[-0.02em] text-ink">{st.account_holder ?? filename}</h2>
          <dl className="mt-2 flex flex-wrap gap-x-6 gap-y-1.5 text-[12.5px]">
            <Meta label={r.iban}>
              <span className="num">{formatIban(st.iban)}</span>
              {st.iban_valid && (
                <span className="ml-1.5 inline-flex items-center gap-1 text-[11px] text-muted" title={r.checksumTitle}>
                  <BadgeCheck className="h-3.5 w-3.5" /> {r.checksum}
                </span>
              )}
            </Meta>
            <Meta label={r.currency}>
              <span className="num">{st.currency ?? "—"}</span>
            </Meta>
            <Meta label={r.period}>
              <span className="num">
                {euDate(st.period_start, locale)} – {euDate(st.period_end, locale)}
              </span>
            </Meta>
            <Meta label={r.format}>
              <span className="num">
                {st.date_format ?? "—"} · {st.decimal_style === "comma" ? "1 234,56" : st.decimal_style === "dot" ? "1,234.56" : "—"}
              </span>
            </Meta>
            <Meta label={r.engine}>
              <span className="num">
                {result.processing.precomputed ? r.precomputed : `${result.processing.duration_ms} ms`} · {r.inMemory}
              </span>
            </Meta>
          </dl>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-lg border border-line bg-surface px-3 py-2 text-[12.5px] font-medium text-ink-soft shadow-sm transition-colors hover:border-line-strong hover:text-ink lg:self-auto"
        >
          <RotateCcw className="h-3.5 w-3.5" /> {r.again}
        </button>
      </div>

      <ProofBanner result={result} />

      {ff && (
        <div className="flex items-start gap-3 rounded-xl border border-amber-line bg-amber-soft px-5 py-4">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
          <div className="text-[13px] text-ink-soft">
            <p className="font-semibold text-amber">{t(dict.proof.firstBreak, { row: ff.row, page: ff.page })}</p>
            <p className="mt-0.5">{diagnosis}</p>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-3 rounded-2xl border border-line bg-surface px-5 py-4 shadow-card sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-canvas">
            <FileSpreadsheet className="h-4 w-4 text-ink" />
          </span>
          <div>
            <p className="text-[13.5px] font-semibold text-ink">
              {unlocked ? dict.exports.titleFull : t(dict.exports.titleFree, { n: result.access.visible_rows })}
            </p>
            <p className="text-[12px] text-muted">{dict.exports.note}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => download(buildCsv(result.transactions), exportName(result, "csv", scope))}
            className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3.5 py-2 text-[12.5px] font-semibold text-ink shadow-sm transition-colors hover:border-ink"
          >
            <Download className="h-3.5 w-3.5" /> CSV
          </button>
          <button
            type="button"
            onClick={() => download(buildXlsx(result.transactions, result), exportName(result, "xlsx", scope))}
            className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3.5 py-2 text-[12.5px] font-semibold text-ink shadow-sm transition-colors hover:border-ink"
          >
            <Download className="h-3.5 w-3.5" /> XLSX
          </button>
          {!unlocked && result.access.locked_rows > 0 && (
            <button
              type="button"
              onClick={onUnlock}
              className="inline-flex items-center gap-2 rounded-lg bg-navy px-3.5 py-2 text-[12.5px] font-semibold text-white shadow-sm transition-colors hover:bg-navy-hover"
            >
              <Lock className="h-3.5 w-3.5" /> {plural(locale, result.summary.transaction_count, dict.exports.fullButton)}
            </button>
          )}
        </div>
      </div>

      {camtEnabled() && <CamtExport key={`${filename}-${result.access.unlocked}`} result={result} onUnlock={onUnlock} />}

      <LedgerTable result={result} onUnlock={onUnlock} />

      <Warnings items={result.warnings} />
    </section>
  );
}

function Meta({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-2">
      <dt className="text-muted">{label}</dt>
      <dd className="flex items-center text-ink">{children}</dd>
    </div>
  );
}

function Warnings({ items }: { items: EngineWarning[] }) {
  const { dict } = useI18n();
  const shown = items.filter((w) => w.code !== "ROW_MISMATCH");
  if (!shown.length) return null;
  const icon = { info: Info, warning: AlertTriangle, error: XCircle } as const;
  const tone = { info: "text-muted", warning: "text-amber", error: "text-crimson" } as const;
  return (
    <details className="group rounded-xl border border-line bg-surface px-5 py-3 shadow-card">
      <summary className="cursor-pointer list-none text-[12.5px] font-medium text-ink-soft">
        {dict.notes.title} <span className="num text-muted">({shown.length})</span>
        <span className="ml-2 text-muted group-open:hidden">{dict.notes.show}</span>
      </summary>
      <ul className="mt-3 space-y-2">
        {shown.map((w, i) => {
          const Icon = icon[w.severity];
          const template = dict.notes.codes[w.code];
          return (
            <li key={`${w.code}-${i}`} className="flex items-start gap-2.5 text-[12.5px] text-ink-soft">
              <Icon className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${tone[w.severity]}`} />
              <span>{template ? t(template, w.params ?? {}) : w.message}</span>
            </li>
          );
        })}
      </ul>
    </details>
  );
}
