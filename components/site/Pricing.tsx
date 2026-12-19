import { Check } from "lucide-react";
import { PLANS } from "@/lib/checkout";

const FREE = {
  name: "Free",
  price: "€0",
  cadence: "no account",
  blurb: "Verify any statement and export a preview.",
  features: ["Full balance proof on every row", "First 10 rows as CSV / XLSX", "Zero-retention processing"],
};

export function Pricing() {
  const tiers = [FREE, ...PLANS];
  return (
    <section id="pricing" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Pricing</p>
            <h2 className="mt-2 text-[32px] font-semibold leading-tight tracking-[-0.03em] text-ink">
              Verification is free. Exports scale with you.
            </h2>
          </div>
          <p className="max-w-sm text-[13.5px] text-muted">Prices exclude VAT. Cancel anytime.</p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {tiers.map((t, i) => {
            const featured = i === 1;
            return (
              <div
                key={t.name}
                className={`flex flex-col rounded-2xl border bg-surface p-7 ${
                  featured ? "border-ink shadow-lift" : "border-line shadow-card"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-[15px] font-semibold text-ink">{t.name}</h3>
                  {featured && (
                    <span className="rounded-full bg-navy px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-white">
                      Recommended
                    </span>
                  )}
                </div>
                <p className="mt-4">
                  <span className="num text-[34px] font-semibold tracking-tight text-ink">{t.price}</span>
                  <span className="ml-1.5 text-[13px] text-muted">{t.cadence}</span>
                </p>
                <p className="mt-2 text-[13px] text-muted">{t.blurb}</p>
                <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-[13px] text-ink-soft">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink" strokeWidth={2.5} />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#verify"
                  className={`mt-7 rounded-lg px-4 py-2.5 text-center text-[13px] font-semibold transition-colors ${
                    featured ? "bg-navy text-white hover:bg-navy-hover" : "border border-line text-ink hover:border-ink"
                  }`}
                >
                  {i === 0 ? "Verify a statement" : `Start with ${t.name}`}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
