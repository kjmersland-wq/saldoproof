import { Cpu, Globe2, ShieldCheck } from "lucide-react";
import type { Dictionary } from "@/dictionaries/en";

const ICONS = [Cpu, ShieldCheck, Globe2];

export function HeroIntro({ dict }: { dict: Dictionary }) {
  const h = dict.hero;
  return (
    <div className="lg:pt-6">
      <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-[11.5px] font-medium text-ink-soft shadow-sm">
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
        {h.eyebrow}
      </p>
      <h1 className="mt-6 text-[38px] font-semibold leading-[1.05] tracking-[-0.035em] text-ink sm:text-[50px] xl:text-[56px]">
        {h.titleLine1}
        <br />
        <span className="text-ink-soft">{h.titleLine2}</span>
      </h1>
      <p className="mt-6 max-w-xl text-[16.5px] leading-relaxed text-muted">{h.lead}</p>

      <div className="mt-8 max-w-xl overflow-hidden rounded-xl border border-line bg-surface shadow-card">
        <div className="flex items-center justify-between border-b border-line px-4 py-2">
          <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted">{h.proofLabel}</span>
          <span className="num text-[10.5px] text-subtle">{h.tolerance}</span>
        </div>
        <div className="num grid grid-cols-[auto_1fr] gap-x-5 gap-y-1 px-4 py-3 text-[13px]">
          <span className="text-muted">{h.forEachRow}</span>
          <span className="text-ink">
            {h.balance}[i−1] + Δ[i] = {h.balance}[i]
          </span>
          <span className="text-muted">{h.statement}</span>
          <span className="text-ink">
            {h.opening} + Σ {h.credits} − Σ {h.debits} = <span className="font-semibold">{h.closing}</span>
          </span>
          <span className="text-muted">{h.forEachMonth}</span>
          <span className="text-ink">
            {h.closing}[m] = {h.opening}[m+1]
          </span>
        </div>
      </div>

      <ul className="mt-8 grid max-w-xl gap-4 sm:grid-cols-3">
        {h.pillars.map(({ title, body }, i) => {
          const Icon = ICONS[i] ?? Cpu;
          return (
            <li key={title} className="flex flex-col gap-1">
              <span className="flex items-center gap-2 text-[13px] font-semibold text-ink">
                <Icon className="h-4 w-4 text-muted" strokeWidth={1.75} />
                {title}
              </span>
              <span className="text-[12.5px] text-muted">{body}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
