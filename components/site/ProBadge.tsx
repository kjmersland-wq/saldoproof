"use client";

import { BadgeCheck } from "lucide-react";
import { useI18n } from "@/components/i18n/I18nProvider";
import { useLicense } from "@/lib/license";

export function ProBadge() {
  const license = useLicense();
  const { dict } = useI18n();
  if (!license) return null;
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("saldoproof:open-pro"))}
      title={license.displayKey}
      className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-proof-line bg-proof-soft px-2.5 py-1 text-[11.5px] font-semibold text-proof-ink transition-colors hover:border-proof"
    >
      <BadgeCheck className="h-3.5 w-3.5 text-proof" strokeWidth={2.25} />
      {license.plan === "firm" ? dict.nav.firmVerified : dict.nav.proVerified}
    </button>
  );
}
