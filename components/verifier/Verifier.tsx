"use client";

import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { useI18n } from "@/components/i18n/I18nProvider";
import { track } from "@/lib/analytics";
import { VerifyFailure, verifyPdf, verifySample } from "@/lib/api";
import { session, type Source } from "@/lib/session";
import type { VerifyResult } from "@/lib/types";
import { Dashboard } from "./Dashboard";
import { Dropzone } from "./Dropzone";
import { ProModal } from "./ProModal";

export function Verifier({ intro }: { intro: ReactNode }) {
  const { locale, dict } = useI18n();
  const [busy, setBusy] = useState(false);
  const [errorCode, setErrorCode] = useState<string | null>(null);
  // Restored from the in-memory session after a client-side language switch.
  const [result, setResult] = useState<VerifyResult | null>(session.result);
  const [source, setSource] = useState<Source | null>(session.source);
  const [modal, setModal] = useState(false);
  const report = useRef<HTMLDivElement>(null);
  const scrollOnResult = useRef(false);

  useEffect(() => {
    session.result = result;
    session.source = source;
  }, [result, source]);

  useEffect(() => {
    const open = () => setModal(true);
    window.addEventListener("saldoproof:open-pro", open);
    return () => window.removeEventListener("saldoproof:open-pro", open);
  }, []);

  const run = useCallback(async (src: Source) => {
    setBusy(true);
    setErrorCode(null);
    setSource(src);
    const minDelay = new Promise((r) => setTimeout(r, 900));
    try {
      const res = src.kind === "file" ? await verifyPdf(src.file, src.file.name) : await verifySample(src.code);
      await minDelay;
      scrollOnResult.current = true;
      setResult(res);
      track("verification_completed", {
        status: res.status,
        rows: res.summary.transaction_count,
        currency: res.statement.currency,
        source: src.kind === "file" ? "upload" : `sample-${src.code}`,
        locale,
      });
    } catch (e) {
      await minDelay;
      setResult(null);
      setErrorCode(e instanceof VerifyFailure ? e.code : "generic");
      track("verification_failed", { code: e instanceof VerifyFailure ? e.code : "generic", locale });
    } finally {
      setBusy(false);
    }
  }, [locale]);

  useEffect(() => {
    if (result && scrollOnResult.current) {
      scrollOnResult.current = false;
      report.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [result]);

  const errors = dict.errors as Record<string, string>;
  const error = errorCode ? (errors[errorCode] ?? errors.generic) : null;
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

      {modal && (
        <ProModal
          totalRows={result?.summary.transaction_count}
          onClose={() => setModal(false)}
          onActivated={() => {
            setModal(false);
            // Re-run with the licence header so the server returns every row.
            if (source) void run(source);
          }}
        />
      )}
    </>
  );
}
