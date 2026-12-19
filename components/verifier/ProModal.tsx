"use client";

import { BadgeCheck, Check, KeyRound, Loader2, Lock, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/components/i18n/I18nProvider";
import { track } from "@/lib/analytics";
import { PRICES, startCheckout } from "@/lib/checkout";
import { plural, t } from "@/lib/i18n";
import { type ActivationReason, activateLicense, clearLicense, type Plan, useLicense } from "@/lib/license";

interface Props {
  /** Rows in the current statement; 0 or undefined when nothing has been parsed yet. */
  totalRows?: number;
  onClose: () => void;
  /** Called after a licence was activated; the parent re-runs verification with it. */
  onActivated: () => void;
}

/** Mount only while open — the dialog never exists in the DOM otherwise. */
export function ProModal({ totalRows, onClose, onActivated }: Props) {
  const { locale, dict } = useI18n();
  const m = dict.modal;
  const dialog = useRef<HTMLDialogElement>(null);
  const license = useLicense();
  const [plan, setPlan] = useState<Plan>("pro");
  const [notice, setNotice] = useState<string | null>(null);
  const [key, setKey] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "ok" | ActivationReason>("idle");

  useEffect(() => {
    const d = dialog.current;
    if (d && !d.open) d.showModal();
  }, []);

  const plans: { id: Plan; name: string; blurb: string; features: string[] }[] = [
    { id: "pro", ...dict.pricing.pro },
    { id: "firm", ...dict.pricing.firm },
  ];
  const planName = (id: Plan) => (id === "firm" ? dict.pricing.firm.name : dict.pricing.pro.name);

  const activate = async () => {
    setState("busy");
    const res = await activateLicense(key);
    if (res.ok) {
      setState("ok");
      setKey("");
      onActivated();
    } else {
      setState(res.reason);
    }
  };

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && dialog.current?.close()}
      aria-labelledby="pro-modal-title"
      className="m-auto w-[min(660px,calc(100vw-2rem))] rounded-2xl border border-line bg-surface p-0 text-ink shadow-lift backdrop:bg-ink/30 backdrop:backdrop-blur-[2px]"
    >
      <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5">
        <div>
          <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            <Lock className="h-3 w-3" /> {m.eyebrow}
          </p>
          <h2 id="pro-modal-title" className="mt-1.5 text-[20px] font-semibold tracking-[-0.02em]">
            {m.title}
          </h2>
          <p className="mt-1 text-[13px] text-muted">
            {totalRows && totalRows > 0 ? plural(locale, totalRows, m.subtitle) : m.subtitleGeneric}
          </p>
        </div>
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          aria-label={m.close}
          className="rounded-md p-1.5 text-muted hover:bg-canvas hover:text-ink"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {license ? (
        <div className="flex flex-col gap-3 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2 text-[13.5px] font-medium text-proof-ink">
            <BadgeCheck className="h-4 w-4 text-proof" />
            {t(m.activated, { plan: planName(license.plan) })}
          </p>
          <div className="flex items-center gap-3 text-[12px] text-muted">
            <span className="num">{t(m.activeAs, { key: license.displayKey })}</span>
            <button type="button" onClick={clearLicense} className="underline underline-offset-4 hover:text-ink">
              {m.remove}
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="grid gap-3 px-6 py-5 sm:grid-cols-2" role="radiogroup" aria-label={m.planAria}>
            {plans.map((p) => (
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
                <div className="flex w-full items-baseline justify-between gap-2">
                  <span className="text-[14px] font-semibold">{p.name}</span>
                  <span className="whitespace-nowrap">
                    <span className="num text-[18px] font-semibold">{PRICES[p.id]}</span>
                    <span className="ml-1 text-[11.5px] text-muted">{dict.pricing.perMonth}</span>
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
              data-mmp-click={plan === "firm" ? "Checkout Firm" : "Checkout Pro"}
              onClick={() => {
                track("checkout_started", { plan, locale, from: "modal" });
                setNotice(startCheckout(plan, locale) ? null : m.checkoutUnavailable);
              }}
              className="w-full rounded-lg bg-navy px-4 py-3 text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-navy-hover"
            >
              {m.checkout} · {t(dict.pricing.start, { plan: planName(plan) })}
            </button>
            <p className="mt-2 text-center text-[11.5px] text-muted">{m.checkoutNote}</p>
            {notice && <p className="mt-3 rounded-lg border border-amber-line bg-amber-soft px-3 py-2 text-[12.5px] text-amber">{notice}</p>}
          </div>
        </>
      )}

      {!license && (
        <form
          className="border-t border-line bg-canvas/70 px-6 py-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (state !== "busy") void activate();
          }}
        >
          <label htmlFor="license-key" className="mb-2 block text-[12.5px] font-medium text-ink-soft">
            {m.activateTitle}
          </label>
          <div className="flex items-center gap-2">
            <KeyRound className="h-4 w-4 shrink-0 text-muted" />
            <input
              id="license-key"
              value={key}
              onChange={(e) => {
                setKey(e.target.value);
                if (state !== "busy") setState("idle");
              }}
              placeholder={m.placeholder}
              autoComplete="off"
              spellCheck={false}
              className="num min-w-0 flex-1 rounded-md border border-line bg-surface px-3 py-2 text-[12.5px] outline-none placeholder:font-sans placeholder:text-subtle focus:border-ink"
            />
            <button
              type="submit"
              disabled={!key.trim() || state === "busy"}
              className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-3 py-2 text-[12.5px] font-semibold hover:border-ink disabled:opacity-50"
            >
              {state === "busy" && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              {state === "busy" ? m.activating : m.activate}
            </button>
          </div>
          {state !== "idle" && state !== "busy" && state !== "ok" && (
            <p className="mt-2 text-[12px] text-crimson">{m.reasons[state]}</p>
          )}
        </form>
      )}
    </dialog>
  );
}
