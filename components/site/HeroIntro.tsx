import { Cpu, Globe2, ShieldCheck } from "lucide-react";

export function HeroIntro() {
  return (
    <div className="lg:pt-6">
      <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-[11.5px] font-medium text-ink-soft shadow-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-ink" />
        For accountants, CFOs and finance teams across Europe
      </p>
      <h1 className="mt-6 text-[40px] font-semibold leading-[1.04] tracking-[-0.035em] text-ink sm:text-[52px] xl:text-[58px]">
        Bank Statement PDFs.
        <br />
        <span className="text-ink-soft">Mathematically Verified.</span>
      </h1>
      <p className="mt-6 max-w-xl text-[16.5px] leading-relaxed text-muted">
        SaldoProof reads every figure by its exact X/Y position on the page, rebuilds the ledger column by column, then
        proves it: each running balance must follow from the one above, and the whole statement must close to the cent.
        Deterministic extraction — zero AI, zero hallucinated numbers.
      </p>

      <div className="mt-8 max-w-xl overflow-hidden rounded-xl border border-line bg-surface shadow-card">
        <div className="flex items-center justify-between border-b border-line px-4 py-2">
          <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted">Balance proof</span>
          <span className="num text-[10.5px] text-subtle">tolerance &lt; 0,01</span>
        </div>
        <div className="num grid grid-cols-[auto_1fr] gap-x-5 gap-y-1 px-4 py-3 text-[13px]">
          <span className="text-muted">∀ row i</span>
          <span className="text-ink">balance[i−1] + Δ[i] = balance[i]</span>
          <span className="text-muted">statement</span>
          <span className="text-ink">
            opening + Σ credits − Σ debits = <span className="font-semibold">closing</span>
          </span>
        </div>
      </div>

      <ul className="mt-8 grid max-w-xl gap-4 sm:grid-cols-3">
        {[
          { icon: Cpu, title: "Deterministic", body: "Same PDF, same output. Every time." },
          { icon: ShieldCheck, title: "Zero retention", body: "In-memory only. Nothing stored." },
          { icon: Globe2, title: "European formats", body: "1 250,50 · DD.MM.YYYY · IBAN" },
        ].map(({ icon: Icon, title, body }) => (
          <li key={title} className="flex flex-col gap-1">
            <span className="flex items-center gap-2 text-[13px] font-semibold text-ink">
              <Icon className="h-4 w-4 text-muted" strokeWidth={1.75} />
              {title}
            </span>
            <span className="text-[12.5px] text-muted">{body}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
