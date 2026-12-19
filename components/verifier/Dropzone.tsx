"use client";

import { AlertTriangle, ArrowRight, FileText, Lock, ScanLine, UploadCloud } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { MAX_UPLOAD_BYTES, SAMPLES, type SampleCode } from "@/lib/api";

const STEPS = [
  "Reading text layer with X/Y coordinates",
  "Anchoring ledger columns to header geometry",
  "Parsing European amounts and dates",
  "Chaining running balances row by row",
  "Reconciling opening + transactions = closing",
];

interface Props {
  busy: boolean;
  busyLabel: string | null;
  error: string | null;
  onFile: (file: File) => void;
  onSample: (code: SampleCode) => void;
}

export function Dropzone({ busy, busyLabel, error, onFile, onSample }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [sample, setSample] = useState<(typeof SAMPLES)[number]["code"]>("nok");

  const accept = useCallback(
    (file: File | undefined) => {
      if (!file) return;
      const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
      if (!isPdf) return setLocalError("Only PDF bank statements are supported.");
      if (file.size > MAX_UPLOAD_BYTES) return setLocalError("This PDF is larger than 4.4 MB.");
      setLocalError(null);
      onFile(file);
    },
    [onFile],
  );

  const shownError = localError ?? error;
  const active = SAMPLES.find((s) => s.code === sample)!;

  return (
    <div id="verify" className="scroll-mt-24 rounded-2xl border border-line bg-surface shadow-lift">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div className="flex items-center gap-2 text-[13px] font-semibold text-ink">
          <ScanLine className="h-4 w-4 text-muted" />
          Verification engine
        </div>
        <span className="num hidden text-[11px] text-muted sm:inline">PDF · ≤ 4.4 MB · digital statements</span>
      </div>

      <div className="p-5">
        {busy ? (
          <Processing label={busyLabel} />
        ) : (
          <label
            onDragOver={(e) => {
              e.preventDefault();
              setDrag(true);
            }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDrag(false);
              accept(e.dataTransfer.files?.[0]);
            }}
            className={`group relative flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-6 py-10 text-center transition-all ${
              drag
                ? "border-ink bg-canvas shadow-[inset_0_0_0_1px_rgb(15_23_42)]"
                : "border-line-strong bg-canvas/60 hover:border-ink-soft hover:bg-canvas"
            }`}
          >
            <input
              ref={input}
              type="file"
              accept="application/pdf,.pdf"
              className="sr-only"
              onChange={(e) => {
                accept(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface shadow-sm transition-transform group-hover:-translate-y-0.5">
              <UploadCloud className="h-5 w-5 text-ink" strokeWidth={1.75} />
            </div>
            <p className="text-[15px] font-semibold text-ink">Drop a bank statement PDF</p>
            <p className="mt-1 text-[13px] text-muted">
              or <span className="font-medium text-ink underline decoration-line-strong underline-offset-4">browse files</span>
              {" "}— processed in memory, never stored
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
          No PDF at hand
          <span className="h-px flex-1 bg-line" />
        </div>

        <div className="rounded-xl border border-line bg-canvas/60 p-3">
          <div className="mb-3 flex items-center gap-1 rounded-lg border border-line bg-surface p-1" role="radiogroup" aria-label="Sample statement">
            {SAMPLES.map((s) => (
              <button
                key={s.code}
                type="button"
                role="radio"
                aria-checked={sample === s.code}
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
            className="flex w-full items-center justify-between gap-3 rounded-lg bg-navy px-4 py-3 text-left text-white shadow-sm transition-colors hover:bg-navy-hover disabled:opacity-60"
          >
            <span className="flex items-center gap-3">
              <FileText className="h-4 w-4 text-white/70" />
              <span>
                <span className="block text-[13.5px] font-semibold">Load Sample European Bank Statement</span>
                <span className="block text-[11.5px] text-white/60">
                  {active.bank} · {active.label} · fictional data
                </span>
              </span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => onSample("nok-tampered")}
            className="mt-2 w-full rounded-md px-2 py-1.5 text-[12px] font-medium text-muted transition-colors hover:text-ink"
          >
            Or test a statement with one altered digit →
          </button>
        </div>
      </div>

      <div className="flex items-start gap-2 border-t border-line px-5 py-3 text-[11.5px] leading-relaxed text-muted">
        <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        <p>
          Files are parsed in RAM (<span className="num">io.BytesIO</span>) and discarded after the response. No storage,
          no logs, no training.
        </p>
      </div>
    </div>
  );
}

function Processing({ label }: { label: string | null }) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setStep((s) => Math.min(s + 1, STEPS.length - 1)), 260);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="relative overflow-hidden rounded-xl border border-line bg-canvas/60 px-5 py-6" aria-live="polite">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="h-1/3 w-full bg-gradient-to-b from-transparent via-ink/[0.03] to-transparent [animation:sp-scan_1.4s_linear_infinite]" />
      </div>
      <p className="num mb-4 truncate text-[12px] text-muted">{label ?? "statement.pdf"}</p>
      <ol className="space-y-2.5">
        {STEPS.map((s, i) => (
          <li key={s} className={`flex items-center gap-3 text-[13px] transition-opacity ${i <= step ? "opacity-100" : "opacity-35"}`}>
            <span
              className={`flex h-4 w-4 items-center justify-center rounded-full border ${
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
