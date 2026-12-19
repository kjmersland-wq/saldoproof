"use client";

import { useState } from "react";
import { useI18n } from "@/components/i18n/I18nProvider";
import { track } from "@/lib/analytics";
import { startCheckout } from "@/lib/checkout";
import type { Plan } from "@/lib/license";

export function openProModal() {
  window.dispatchEvent(new Event("saldoproof:open-pro"));
}

export function CheckoutButton({ plan, featured, label }: { plan: Plan; featured: boolean; label: string }) {
  const { locale, dict } = useI18n();
  const [unavailable, setUnavailable] = useState(false);
  return (
    <div className="mt-7">
      <button
        type="button"
        data-mmp-click={plan === "firm" ? "Checkout Firm" : "Checkout Pro"}
        onClick={() => {
          track("checkout_started", { plan, locale, from: "pricing" });
          setUnavailable(!startCheckout(plan, locale));
        }}
        className={`w-full rounded-lg px-4 py-2.5 text-center text-[13px] font-semibold transition-colors ${
          featured ? "bg-navy text-white hover:bg-navy-hover" : "border border-line text-ink hover:border-ink"
        }`}
      >
        {label}
      </button>
      {unavailable && <p className="mt-2 text-center text-[12px] text-amber">{dict.pricing.unavailable}</p>}
    </div>
  );
}

export function ActivateLink({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={openProModal}
      className="text-[13px] font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
    >
      {label}
    </button>
  );
}
