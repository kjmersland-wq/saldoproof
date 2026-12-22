"use client";

import { AlertTriangle, Download, FileCode2, Lock } from "lucide-react";
import { useMemo, useState } from "react";
import { useI18n } from "@/components/i18n/I18nProvider";
import { buildCamt, CAMT_CURRENCIES, camtBlocker, compactIban, isValidIban } from "@/lib/camt";
import { download } from "@/lib/export";
import { formatIban } from "@/lib/format";
import { t } from "@/lib/i18n";
import type { VerifyResult } from "@/lib/types";

const FIELD =
  "h-9 rounded-lg border border-line bg-surface px-3 text-[13px] text-ink shadow-sm outline-none focus:border-ink";

/** CAMT.053 export. The user confirms the account, because a PDF also prints other parties' IBANs. */
export function CamtExport({ result, onUnlock }: { result: VerifyResult; onUnlock: () => void }) {
  const { dict } = useI18n();
  const d = dict.camt;
  const [iban, setIban] = useState(result.statement.iban ? formatIban(result.statement.iban) : "");
  const [currency, setCurrency] = useState(result.statement.currency ?? "");
  const [confirmed, setConfirmed] = useState(false);

  const blocker = camtBlocker(result);
  const ibanOk = isValidIban(iban);
  const files = useMemo(
    () => (!blocker && ibanOk && currency ? buildCamt(result, { iban, currency }) : []),
    [blocker, ibanOk, currency, iban, result],
  );

  return (
    <section aria-label={d.title} className="rounded-2xl border border-line bg-surface px-5 py-4 shadow-card">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-canvas">
          <FileCode2 className="h-4 w-4 text-ink" />
        </span>
        <div>
          <p className="text-[13.5px] font-semibold text-ink">
            {d.title}
            <span className="ml-2 rounded-full border border-line bg-canvas px-2 py-0.5 text-[11px] font-medium text-ink-soft">{d.badge}</span>
          </p>
          <p className="text-[12px] text-muted">{d.note}</p>
        </div>
      </div>

      <p className="mt-3 text-[12.5px] text-ink-soft">{d.programs}</p>

      {blocker === "LOCKED" ? (
        <button
          type="button"
          onClick={onUnlock}
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-navy px-3.5 py-2 text-[12.5px] font-semibold text-white shadow-sm transition-colors hover:bg-navy-hover"
        >
          <Lock className="h-3.5 w-3.5" /> {d.locked}
        </button>
      ) : blocker ? (
        <p role="alert" className="mt-4 flex items-start gap-2 text-[12.5px] text-amber">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          {blocker === "NO_ROWS" ? d.noRows : d.notVerified}
        </p>
      ) : (
        <div className="mt-4 space-y-3">
          <div className="flex flex-wrap gap-3">
            <label className="flex w-full flex-col gap-1 text-[12px] text-muted sm:w-80">
              {d.iban}
              <input
                value={iban}
                onChange={(e) => {
                  setIban(e.target.value);
                  setConfirmed(false);
                }}
                spellCheck={false}
                autoComplete="off"
                aria-invalid={iban !== "" && !ibanOk}
                className={`num ${FIELD}`}
              />
            </label>
            <label className="flex flex-col gap-1 text-[12px] text-muted">
              {d.currency}
              <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={FIELD}>
                <option value="" disabled>
                  —
                </option>
                {CAMT_CURRENCIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
          </div>
          {!ibanOk && <p className="text-[12.5px] text-amber">{iban ? d.ibanInvalid : d.ibanMissing}</p>}
          <label className="flex items-start gap-2 text-[12.5px] text-ink-soft">
            <input
              type="checkbox"
              checked={confirmed}
              disabled={!ibanOk}
              onChange={(e) => setConfirmed(e.target.checked)}
              className="mt-0.5"
            />
            {d.confirm}
          </label>
          {files.length > 1 && <p className="text-[12.5px] text-muted">{d.split}</p>}
          <div className="flex flex-wrap gap-2">
            {(files.length ? files : [null]).map((f) => (
              <button
                key={f?.year ?? "none"}
                type="button"
                disabled={!f || !confirmed}
                onClick={() =>
                  f &&
                  download(
                    new Blob([f.xml], { type: "application/xml" }),
                    `saldoproof_${compactIban(iban).slice(-4)}_${f.periodStart}_${f.periodEnd}_camt053.xml`,
                  )
                }
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3.5 py-2 text-[12.5px] font-semibold text-ink shadow-sm transition-colors enabled:hover:border-ink disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Download className="h-3.5 w-3.5" />
                {files.length > 1 && f ? t(d.downloadYear, { year: f.year }) : d.download}
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
