"use client";

import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { type SampleCode, VerifyFailure, verifyPdf, verifySample } from "@/lib/api";
import type { VerifyResult } from "@/lib/types";
import { Dashboard } from "./Dashboard";
import { Dropzone } from "./Dropzone";
import { ProModal } from "./ProModal";

type Source = { kind: "file"; file: File } | { kind: "sample"; code: SampleCode };

export function Verifier({ intro }: { intro: ReactNode }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<VerifyResult | null>(null);
  const [source, setSource] = useState<Source | null>(null);
  const [modal, setModal] = useState(false);
  const report = useRef<HTMLDivElement>(null);

  const run = useCallback(async (src: Source) => {
    setBusy(true);
    setError(null);
    setSource(src);
    // Keep the processing state visible long enough to read; the engine is usually faster.
    const minDelay = new Promise((r) => setTimeout(r, 900));
    try {
      const res = src.kind === "file" ? await verifyPdf(src.file, src.file.name) : await verifySample(src.code);
      await minDelay;
      setResult(res);
    } catch (e) {
      await minDelay;
      setResult(null);
      setError(e instanceof VerifyFailure ? e.message : "Unexpected error while verifying the statement.");
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    if (result) report.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [result]);

  const filename = source?.kind === "file" ? source.file.name : `statement-${source?.code ?? "sample"}.pdf`;

  return (
    <>
      <section className="relative">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[560px] hairline-grid [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="relative mx-auto grid max-w-7xl items-start gap-12 px-5 pb-16 pt-14 sm:px-8 lg:grid-cols-[1.08fr_1fr] lg:gap-16 lg:pt-20">
          {intro}
          <Dropzone
            busy={busy}
            busyLabel={busy ? filename : null}
            error={error}
            onFile={(file) => run({ kind: "file", file })}
            onSample={(code) => run({ kind: "sample", code })}
          />
        </div>
      </section>

      <div ref={report} className="scroll-mt-20">
        {result && (
          <div className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
            <Dashboard
              result={result}
              filename={filename}
              onUnlock={() => setModal(true)}
              onReset={() => {
                setResult(null);
                setSource(null);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
          </div>
        )}
      </div>

      <ProModal
        open={modal}
        totalRows={result?.summary.transaction_count ?? 0}
        onClose={() => setModal(false)}
        onLicense={() => {
          setModal(false);
          if (source) run(source);
        }}
      />
    </>
  );
}
