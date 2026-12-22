import { Check } from "lucide-react";
import { getGuides, guidePath } from "@/content/guides";
import type { Dictionary } from "@/dictionaries/en";
import { PRICES } from "@/lib/checkout";
import { type Locale, localePath } from "@/lib/i18n";
import { ActivateLink, CheckoutButton } from "./PricingActions";

export function Pricing({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const p = dict.pricing;
  const tiers = [
    { id: "free" as const, name: p.free.name, price: p.free.price, cadence: p.free.cadence, blurb: p.free.blurb, features: p.free.features },
    { id: "pro" as const, name: p.pro.name, price: PRICES.pro, cadence: p.perMonth, blurb: p.pro.blurb, features: p.pro.features },
    { id: "firm" as const, name: p.firm.name, price: PRICES.firm, cadence: p.perMonth, blurb: p.firm.blurb, features: p.firm.features },
  ];
  return (
    <section id="pricing" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">{p.eyebrow}</p>
            <h2 className="mt-2 text-[30px] font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-[32px]">{p.title}</h2>
          </div>
          <div className="flex flex-col items-start gap-1.5 md:items-end">
            <p className="text-[13.5px] text-muted">{p.vatNote}</p>
            <ActivateLink label={p.activateLink} />
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {tiers.map((tier) => {
            const featured = tier.id === "pro";
            return (
              <div
                key={tier.id}
                className={`flex flex-col rounded-2xl border bg-surface p-7 ${featured ? "border-ink shadow-lift" : "border-line shadow-card"}`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-[15px] font-semibold text-ink">{tier.name}</h3>
                  {featured && (
                    <span className="rounded-full bg-navy px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-white">
                      {p.recommended}
                    </span>
                  )}
                </div>
                <p className="mt-4">
                  <span className="num text-[34px] font-semibold tracking-tight text-ink">{tier.price}</span>
                  <span className="ml-1.5 text-[13px] text-muted">{tier.cadence}</span>
                </p>
                <p className="mt-2 text-[13px] text-muted">{tier.blurb}</p>
                <ul className="mt-6 flex-1 space-y-2.5 border-t border-line pt-5">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-[13px] text-ink-soft">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink" strokeWidth={2.5} />
                      {f}
                    </li>
                  ))}
                </ul>
                {tier.id === "firm" && (
                  <a
                    href={guidePath(locale, "accountants")}
                    className="mt-5 text-[13px] font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
                  >
                    {getGuides(locale).ui.labels.accountantsLink}
                  </a>
                )}
                {tier.id === "free" ? (
                  <a
                    href={`${localePath(locale)}#verify`}
                    className="mt-7 rounded-lg border border-line px-4 py-2.5 text-center text-[13px] font-semibold text-ink transition-colors hover:border-ink"
                  >
                    {p.free.cta}
                  </a>
                ) : (
                  <CheckoutButton plan={tier.id} featured={featured} label={p.start.replace("{plan}", tier.name)} />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
