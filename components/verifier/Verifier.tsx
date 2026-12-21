"use client";

import { type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useI18n } from "@/components/i18n/I18nProvider";
import { track } from "@/lib/analytics";
import { CHAIN_SAMPLES, VerifyFailure, verifyPdf, verifySample } from "@/lib/api";
import { buildChain, type ChainInput } from "@/lib/chain";
import { t } from "@/lib/i18n";
import { session, type Source } from "@/lib/session";
import type { VerifyResult } from "@/lib/types";
import { ChainReport } from "./ChainReport";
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
  const [chain, setChain] = useState<ChainInput[] | null>(session.chain);
  const [selected, setSelected] = useState<number | null>(null);
  const [progress, setProgress] = useState<string | null>(null);
  const [modal, setModal] = useState(false);
  const detail = useRef<HTMLDivElement>(null);
  const report = useRef<HTMLDivElement>(null);
  const scrollOnResult = useRef(false);

  useEffect(() => {
    session.result = result;
    session.source = source;
    session.chain = chain;
  }, [result, source, chain]);

  useEffect(() => {
    const open = () => setModal(true);
    window.addEventListener("saldoproof:open-pro", open);
    return () => window.removeEventListener("saldoproof:open-pro", open);
  }, []);

  // "Watch a 3-month chain proof" in the methodology section runs the demo up here.
  const runRef = useRef<(src: Source) => Promise<void>>(async () => {});
  const busyRef = useRef(false);
  useEffect(() => {
    const demo = () => {
      if (busyRef.current) return;
      document.getElementById("verify")?.scrollIntoView({ behavior: "smooth", block: "start" });
      void runRef.current({ kind: "chain-sample", sample: "full" });
    };
    window.addEventListener("saldoproof:chain-demo", demo);
    return () => window.removeEventListener("saldoproof:chain-demo", demo);
  }, []);

  const runChain = useCallback(
    async (src: Extract<Source, { kind: "chain" | "chain-sample" }>) => {
      const jobs =
        src.kind === "chain"
          ? src.files.map((file) => ({ name: file.name, go: () => verifyPdf(file, file.name) }))
          : CHAIN_SAMPLES[src.sample].map((code) => ({ name: `statement-${code}.pdf`, go: () => verifySample(code) }));
      const minDelay = new Promise((r) => setTimeout(r, 900));
      const items: ChainInput[] = [];
      // One request per PDF, sequentially: each stays within the upload limit and is discarded after its response.
      for (const [i, job] of jobs.entries()) {
        setProgress(`${t(dict.engine.chainProgress, { i: i + 1, n: jobs.length })} · ${job.name}`);
        try {
          items.push({ name: job.name, result: await job.go() });
        } catch (e) {
          items.push({ name: job.name, result: null, error: e instanceof VerifyFailure ? e.code : "generic" });
        }
      }
      await minDelay;
      setProgress(null);
      const report = buildChain(items);
      scrollOnResult.current = true;
      setResult(null);
      setSelected(null);
      setChain(items);
      track("chain_completed", {
        status: report.status,
        statements: report.counts.statements,
        failed: report.counts.failed,
        source: src.kind === "chain" ? "upload" : `sample-${src.sample}`,
        locale,
      });
    },
    [dict, locale],
  );

  const run = useCallback(async (src: Source) => {
    setBusy(true);
    setErrorCode(null);
    setSource(src);
    if (src.kind === "chain" || src.kind === "chain-sample") {
      try {
        await runChain(src);
      } finally {
        setBusy(false);
      }
      return;
    }
    const minDelay = new Promise((r) => setTimeout(r, 900));
    try {
      const res = src.kind === "file" ? await verifyPdf(src.file, src.file.name) : await verifySample(src.code);
      await minDelay;
      scrollOnResult.current = true;
      setChain(null);
      setSelected(null);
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
  }, [locale, runChain]);

  useEffect(() => {
    runRef.current = run;
    busyRef.current = busy;
  }, [run, busy]);

  useEffect(() => {
    if ((result || chain) && scrollOnResult.current) {
      scrollOnResult.current = false;
      report.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [result, chain]);

  const chainReport = useMemo(() => (chain ? buildChain(chain) : null), [chain]);
  const opened = chainReport && selected !== null ? chainReport.statements[selected] : null;

  useEffect(() => {
    if (selected !== null) detail.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [selected]);

  const reset = () => {
    setResult(null);
    setChain(null);
    setSelected(null);
    setSource(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const errors = dict.errors as Record<string, string>;
  const error = errorCode ? (errors[errorCode] ?? errors.generic) : null;
  const filename =
    source?.kind === "file" ? source.file.name : source?.kind === "sample" ? `statement-${source.code}.pdf` : "statement.pdf";

  return (
    <>
      <section className="relative">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[560px] hairline-grid [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="relative mx-auto grid max-w-7xl items-start gap-12 px-5 pb-16 pt-14 sm:px-8 lg:grid-cols-[1.08fr_1fr] lg:gap-16 lg:pt-20">
          {intro}
          <Dropzone
            busy={busy}
            busyLabel={busy ? (progress ?? filename) : null}
            error={error}
            onFile={(file) => run({ kind: "file", file })}
            onFiles={(files) => run({ kind: "chain", files })}
            onSample={(code) => run({ kind: "sample", code })}
            onChainSample={(sample) => run({ kind: "chain-sample", sample })}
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
              onReset={reset}
            />
          </div>
        )}
        {chainReport && (
          <div className="mx-auto max-w-7xl space-y-8 px-5 pb-20 sm:px-8">
            <ChainReport
              report={chainReport}
              selected={selected}
              onToggle={(i) => setSelected((cur) => (cur === i ? null : i))}
              onReset={reset}
            />
            {opened && (
              <div ref={detail} className="scroll-mt-20 border-t border-line pt-8">
                <Dashboard result={opened.result} filename={opened.name} onUnlock={() => setModal(true)} onReset={reset} />
              </div>
            )}
          </div>
        )}
      </div>

      {modal && (
        <ProModal
          totalRows={result?.summary.transaction_count ?? opened?.result.summary.transaction_count}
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
