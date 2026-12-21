"use client";

import { AlertTriangle, ArrowRight, FileText, Link2, Lock, ScanLine, UploadCloud } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useI18n } from "@/components/i18n/I18nProvider";
import { type ChainSampleKind, MAX_CHAIN_FILES, MAX_UPLOAD_BYTES, SAMPLES } from "@/lib/api";
import { LOCALE_META, type SampleCode, t } from "@/lib/i18n";

interface Props {
  busy: boolean;
  busyLabel: string | null;
  error: string | null;
  onFile: (file: File) => void;
  /** Two or more PDFs: verified one by one, then chained. */
  onFiles: (files: File[]) => void;
  onSample: (code: SampleCode | "nok-tampered") => void;
  onChainSample: (kind: ChainSampleKind) => void;
}

export function Dropzone({ busy, busyLabel, error, onFile, onFiles, onSample, onChainSample }: Props) {
  const { locale, dict } = useI18n();
  const e = dict.engine;
  const [drag, setDrag] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [sample, setSample] = useState<SampleCode>(LOCALE_META[locale].sample);

  const accept = useCallback(
    (list: FileList | null | undefined) => {
      const files = Array.from(list ?? []);
      if (!files.length) return;
      if (files.length > MAX_CHAIN_FILES) return setLocalError(t(dict.errors.tooMany, { n: MAX_CHAIN_FILES }));
      for (const file of files) {
        const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
        if (!isPdf) return setLocalError(files.length > 1 ? `${file.name}: ${dict.errors.notPdf}` : dict.errors.notPdf);
        if (file.size > MAX_UPLOAD_BYTES) return setLocalError(files.length > 1 ? `${file.name}: ${dict.errors.tooLarge}` : dict.errors.tooLarge);
      }
      setLocalError(null);
      if (files.length === 1) onFile(files[0]);
      else onFiles(files);
    },
    [onFile, onFiles, dict],
  );

  const shownError = localError ?? error;
  const active = SAMPLES.find((s) => s.code === sample) ?? SAMPLES[0];
  const [before, after] = e.footer.split("{code}");

  return (
    <div id="verify" className="scroll-mt-24 rounded-2xl border border-line bg-surface shadow-lift">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div className="flex items-center gap-2 text-[13px] font-semibold text-ink">
          <ScanLine className="h-4 w-4 text-muted" />
          {e.title}
        </div>
        <span className="num hidden text-[11px] text-muted sm:inline">{e.spec}</span>
      </div>

      <div className="p-5">
        {busy ? (
          <Processing label={busyLabel} steps={e.steps} />
        ) : (
          <label
            onDragOver={(ev) => {
              ev.preventDefault();
              setDrag(true);
            }}
            onDragLeave={() => setDrag(false)}
            onDrop={(ev) => {
              ev.preventDefault();
              setDrag(false);
              accept(ev.dataTransfer.files);
            }}
            className={`group relative flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-6 py-10 text-center transition-all ${
              drag
                ? "border-ink bg-canvas shadow-[inset_0_0_0_1px_rgb(15_23_42)]"
                : "border-line-strong bg-canvas/60 hover:border-ink-soft hover:bg-canvas"
            }`}
          >
            <input
              type="file"
              accept="application/pdf,.pdf"
              multiple
              className="sr-only"
              onChange={(ev) => {
                accept(ev.target.files);
                ev.target.value = "";
              }}
            />
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface shadow-sm transition-transform group-hover:-translate-y-0.5">
              <UploadCloud className="h-5 w-5 text-ink" strokeWidth={1.75} />
            </div>
            <p className="text-[15px] font-semibold text-ink">{e.dropTitle}</p>
            <p className="mt-1 text-[13px] text-muted">
              {e.dropOr}{" "}
              <span className="font-medium text-ink underline decoration-line-strong underline-offset-4">{e.browse}</span> {e.dropSuffix}
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-[12px] text-muted">
              <Link2 className="h-3.5 w-3.5 shrink-0" /> {e.dropMulti}
            </p>
          </label>
        )}

        {shownError && !busy && (
          <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-crimson-line bg-crimson-soft px-3.5 py-3 text-[13px] text-crimson">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{shownError}</span>
          </div>
        )}

        <div className="my-5 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.14em] text-subtle">
          <span className="h-px flex-1 bg-line" />
          {e.divider}
          <span className="h-px flex-1 bg-line" />
        </div>

        <div className="rounded-xl border border-line bg-canvas/60 p-3">
          <div className="mb-3 flex items-center gap-1 rounded-lg border border-line bg-surface p-1" role="radiogroup" aria-label={e.sampleAria}>
            {SAMPLES.map((s) => (
              <button
                key={s.code}
                type="button"
                role="radio"
                aria-checked={sample === s.code}
                title={e.countries[s.code]}
                onClick={() => setSample(s.code)}
                className={`num flex-1 rounded-md py-1.5 text-[12px] font-medium transition-colors ${
                  sample === s.code ? "bg-navy text-white shadow-sm" : "text-muted hover:text-ink"
                }`}
              >
                {s.currency}
              </button>
            ))}
          </div>
          <button
            type="button"
            disabled={busy}
            onClick={() => onSample(sample)}
            data-mmp-click="Load sample"
            className="flex w-full items-center justify-between gap-3 rounded-lg bg-navy px-4 py-3 text-left text-white shadow-sm transition-colors hover:bg-navy-hover disabled:opacity-60"
          >
            <span className="flex items-center gap-3">
              <FileText className="h-4 w-4 shrink-0 text-white/70" />
              <span>
                <span className="block text-[13.5px] font-semibold">{e.sampleButton}</span>
                <span className="block text-[11.5px] text-white/60">
                  {active.bank} · {e.countries[active.code]} · {e.fictional}
                </span>
              </span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => onSample("nok-tampered")}
            data-mmp-click="Load tampered sample"
            className="mt-2 w-full rounded-md px-2 py-1.5 text-[12px] font-medium text-muted transition-colors hover:text-ink"
          >
            {e.tampered}
          </button>
          <div className="mt-2 border-t border-line pt-3 text-center">
            <button
              type="button"
              disabled={busy}
              onClick={() => onChainSample("full")}
              data-mmp-click="Load chain sample"
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-line-strong bg-surface px-4 py-2.5 text-[13px] font-semibold text-ink shadow-sm transition-colors hover:border-ink disabled:opacity-60"
            >
              <Link2 className="h-4 w-4 shrink-0" /> {e.chainSample}
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => onChainSample("gap")}
              data-mmp-click="Load chain sample with gap"
              className="mt-1 rounded-md px-2 py-1.5 text-[12px] font-medium text-muted transition-colors hover:text-ink"
            >
              {e.chainGap}
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-start gap-2 border-t border-line px-5 py-3 text-[11.5px] leading-relaxed text-muted">
        <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        <p>
          {before}
          <span className="num">io.BytesIO</span>
          {after}
        </p>
      </div>
    </div>
  );
}

function Processing({ label, steps }: { label: string | null; steps: string[] }) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setStep((s) => Math.min(s + 1, steps.length - 1)), 260);
    return () => clearInterval(id);
  }, [steps.length]);
  return (
    <div className="relative overflow-hidden rounded-xl border border-line bg-canvas/60 px-5 py-6" aria-live="polite">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="h-1/3 w-full bg-gradient-to-b from-transparent via-ink/[0.03] to-transparent [animation:sp-scan_1.4s_linear_infinite]" />
      </div>
      <p className="num mb-4 truncate text-[12px] text-muted">{label ?? "statement.pdf"}</p>
      <ol className="space-y-2.5">
        {steps.map((s, i) => (
          <li key={s} className={`flex items-center gap-3 text-[13px] transition-opacity ${i <= step ? "opacity-100" : "opacity-35"}`}>
            <span
              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                i < step ? "border-ink bg-ink" : i === step ? "border-ink" : "border-line-strong"
              }`}
            >
              {i < step && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
              {i === step && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ink" />}
            </span>
            <span className={i <= step ? "text-ink" : "text-muted"}>{s}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
