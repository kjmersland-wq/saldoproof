"use client";

import { Check, KeyRound, Lock, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { checkoutAvailable, PLANS, type PlanId, setLicense, startCheckout } from "@/lib/checkout";

interface Props {
  open: boolean;
  totalRows: number;
  onClose: () => void;
  /** Called after a licence key is saved; the parent re-runs verification with it. */
  onLicense: (key: string) => void;
}

export function ProModal({ open, totalRows, onClose, onLicense }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [plan, setPlan] = useState<PlanId>("pro");
  const [notice, setNotice] = useState<string | null>(null);
  const [key, setKey] = useState("");

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const checkout = () => {
    if (!startCheckout(plan)) {
      setNotice("Checkout opens at launch. Leave your licence key below if you already have one.");
    }
  };

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && onClose()}
      className="m-auto w-[min(640px,calc(100vw-2rem))] rounded-2xl border border-line bg-surface p-0 text-ink shadow-lift backdrop:bg-ink/30 backdrop:backdrop-blur-[2px]"
    >
      <div className="flex items-start justify-between border-b border-line px-6 py-5">
        <div>
          <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            <Lock className="h-3 w-3" /> SaldoProof Pro
          </p>
          <h2 className="mt-1.5 text-[20px] font-semibold tracking-[-0.02em]">Export the complete verified ledger</h2>
          <p className="mt-1 text-[13px] text-muted">
            All <span className="num">{totalRows}</span> rows, every page, with the proof sheet attached to your XLSX.
          </p>
        </div>
        <button type="button" onClick={onClose} aria-label="Close" className="rounded-md p-1.5 text-muted hover:bg-canvas hover:text-ink">
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="grid gap-3 px-6 py-5 sm:grid-cols-2" role="radiogroup" aria-label="Plan">
        {PLANS.map((p) => (
          <button
            key={p.id}
            type="button"
            role="radio"
            aria-checked={plan === p.id}
            onClick={() => setPlan(p.id)}
            className={`flex flex-col justify-start rounded-xl border p-4 text-left transition-all ${
              plan === p.id ? "border-ink shadow-[inset_0_0_0_1px_rgb(15_23_42)]" : "border-line hover:border-line-strong"
            }`}
          >
            <div className="flex w-full items-baseline justify-between">
              <span className="text-[14px] font-semibold">{p.name}</span>
              <span>
                <span className="num text-[18px] font-semibold">{p.price}</span>
                <span className="ml-1 text-[11.5px] text-muted">{p.cadence}</span>
              </span>
            </div>
            <p className="mt-1 text-[12px] text-muted">{p.blurb}</p>
            <ul className="mt-3 space-y-1.5">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-[12.5px] text-ink-soft">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink" strokeWidth={2.5} />
                  {f}
                </li>
              ))}
            </ul>
          </button>
        ))}
      </div>

      <div className="px-6 pb-5">
        <button
          type="button"
          onClick={checkout}
          className="w-full rounded-lg bg-navy px-4 py-3 text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-navy-hover"
        >
          Continue to secure checkout
        </button>
        <p className="mt-2 text-center text-[11.5px] text-muted">
          {checkoutAvailable(plan) ? "Payments handled by our merchant of record. Cancel anytime." : "EU VAT invoices. Cancel anytime."}
        </p>
        {notice && <p className="mt-3 rounded-lg border border-amber-line bg-amber-soft px-3 py-2 text-[12.5px] text-amber">{notice}</p>}
      </div>

      <form
        className="flex items-center gap-2 border-t border-line bg-canvas/70 px-6 py-4"
        onSubmit={(e) => {
          e.preventDefault();
          if (!key.trim()) return;
          setLicense(key);
          onLicense(key.trim());
        }}
      >
        <KeyRound className="h-4 w-4 shrink-0 text-muted" />
        <input
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder="Have a licence key?"
          autoComplete="off"
          spellCheck={false}
          className="num min-w-0 flex-1 rounded-md border border-line bg-surface px-3 py-2 text-[12.5px] outline-none placeholder:font-sans placeholder:text-subtle focus:border-ink"
        />
        <button type="submit" className="rounded-md border border-line bg-surface px-3 py-2 text-[12.5px] font-semibold hover:border-ink">
          Apply
        </button>
      </form>
    </dialog>
  );
}
