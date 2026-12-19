import { AlertOctagon, CircleHelp, ShieldCheck } from "lucide-react";
import { euDate, isZero, money, SOURCE_LABEL } from "@/lib/format";
import type { VerifyResult } from "@/lib/types";

export function ProofBanner({ result }: { result: VerifyResult }) {
  const s = result.summary;
  const ccy = result.statement.currency;
  const verified = result.status === "verified";
  const discrepancy = result.status === "discrepancy";

  const cells: { label: string; value: string | null; op?: string; hint?: string; strong?: boolean; signed?: boolean }[] = [
    { label: "Opening balance", value: s.opening_balance, hint: SOURCE_LABEL[s.opening_source ?? ""] },
    { label: `Sum of credits · ${s.credit_count}`, value: s.total_credits, op: "+" },
    { label: `Sum of debits · ${s.debit_count}`, value: s.total_debits, op: "−" },
    { label: "Calculated closing", value: s.calculated_closing, op: "=", strong: true },
    { label: "Stated closing", value: s.stated_closing, op: "vs", hint: SOURCE_LABEL[s.closing_source ?? ""] },
    { label: "Discrepancy", value: s.discrepancy, op: "Δ", strong: true, signed: true },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
      {/* Seal */}
      <div
        className={`flex flex-col gap-3 border-b px-6 py-4 sm:flex-row sm:items-center sm:justify-between ${
          verified ? "border-proof-line bg-proof-soft" : discrepancy ? "border-crimson-line bg-crimson-soft" : "border-amber-line bg-amber-soft"
        }`}
      >
        <div className="flex items-center gap-3">
          {verified ? (
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-proof text-white shadow-sm">
              <ShieldCheck className="h-5 w-5" strokeWidth={2} />
            </span>
          ) : discrepancy ? (
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-crimson text-white shadow-sm">
              <AlertOctagon className="h-5 w-5" strokeWidth={2} />
            </span>
          ) : (
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber text-white shadow-sm">
              <CircleHelp className="h-5 w-5" strokeWidth={2} />
            </span>
          )}
          <div>
            <p
              className={`num text-[13px] font-semibold tracking-[0.08em] ${
                verified ? "text-proof-ink" : discrepancy ? "text-crimson" : "text-amber"
              }`}
            >
              {verified
                ? `MATHEMATICALLY VERIFIED — ${money(s.discrepancy ?? "0", ccy)} DRIFT`
                : discrepancy
                  ? `DISCREPANCY DETECTED — ${money(s.discrepancy, ccy, { signed: true })} DRIFT`
                  : "UNVERIFIABLE — BALANCES NOT FOUND"}
            </p>
            <p className="mt-0.5 text-[12.5px] text-ink-soft">
              {verified
                ? `Every running balance chains to the cent. ${s.rows_verified} of ${s.transaction_count} rows proven, global reconciliation exact.`
                : discrepancy
                  ? `${s.rows_failed} row${s.rows_failed === 1 ? "" : "s"} break the balance chain. Do not import this ledger before review.`
                  : "The statement lacks the balances needed for a proof. Rows were extracted but cannot be certified."}
            </p>
          </div>
        </div>
        <div className="num shrink-0 text-right text-[11px] leading-relaxed text-muted">
          {result.statement.currency ?? "—"} · {euDate(result.statement.period_start)} – {euDate(result.statement.period_end)}
          <br />
          tolerance &lt; {money(s.tolerance, ccy)} · {result.engine.name} v{result.engine.version}
        </div>
      </div>

      {/* Equation */}
      <dl className="grid grid-cols-2 divide-line sm:grid-cols-3 lg:grid-cols-6 lg:divide-x">
        {cells.map((c) => {
          const bad = c.label === "Discrepancy" && c.value !== null && !isZero(c.value);
          const good = c.label === "Discrepancy" && verified;
          return (
            <div key={c.label} className="relative border-b border-line px-5 py-4 lg:border-b-0">
              <dt className="flex items-center gap-1.5 text-[11.5px] font-medium text-muted">
                {c.op && <span className="num text-[11px] text-subtle">{c.op}</span>}
                {c.label}
              </dt>
              <dd
                className={`num mt-1.5 text-[17px] font-semibold tracking-tight sm:text-[18px] ${
                  bad ? "text-crimson" : good ? "text-proof" : c.strong ? "text-ink" : "text-ink-soft"
                }`}
              >
                {money(c.value, ccy, { signed: c.signed && !isZero(c.value) })}
              </dd>
              {c.hint && <p className="mt-1 text-[10.5px] text-subtle">{c.hint}</p>}
            </div>
          );
        })}
      </dl>
    </div>
  );
}
