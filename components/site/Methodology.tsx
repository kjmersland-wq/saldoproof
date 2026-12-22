import { Grid3x3, Landmark, Link2, Sigma } from "lucide-react";
import { getGuides, guidePath } from "@/content/guides";
import type { Dictionary } from "@/dictionaries/en";
import type { Locale } from "@/lib/i18n";
import { ChainDemoButton } from "./ChainDemoButton";

const ICONS = [Grid3x3, Sigma, Landmark, Link2];
const PROOF_PILLAR = 1;
const CHAIN_PILLAR = 3;

export function Methodology({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const m = dict.method;
  return (
    <section id="verification" className="scroll-mt-20 border-t border-line bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">{m.eyebrow}</p>
          <h2 className="mt-2 text-[30px] font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-[32px]">{m.title}</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">{m.lead}</p>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 xl:grid-cols-4">
          {m.pillars.map(({ title, body, spec }, i) => {
            const Icon = ICONS[i] ?? Grid3x3;
            return (
              <article key={title} className="flex flex-col bg-surface p-7">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-canvas">
                    <Icon className="h-[18px] w-[18px] text-ink" strokeWidth={1.75} />
                  </span>
                  <span className="num text-[11px] text-subtle">0{i + 1}</span>
                </div>
                <h3 className="mt-5 text-[16px] font-semibold tracking-[-0.01em] text-ink">{title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{body}</p>
                <ul className="mt-5 space-y-1.5 border-t border-line pt-4">
                  {spec.map((s) => (
                    <li key={s} className="num text-[11.5px] text-ink-soft">
                      — {s}
                    </li>
                  ))}
                </ul>
                {i === PROOF_PILLAR && (
                  <a
                    href={guidePath(locale, "check")}
                    className="mt-5 text-[13px] font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
                  >
                    {getGuides(locale).ui.labels.checkLink}
                  </a>
                )}
                {i === CHAIN_PILLAR && <ChainDemoButton label={m.chainDemo} />}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
