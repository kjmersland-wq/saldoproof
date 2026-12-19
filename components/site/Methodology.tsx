import { Grid3x3, Landmark, Sigma } from "lucide-react";

const PILLARS = [
  {
    icon: Grid3x3,
    title: "Coordinate Grid Parsing",
    body: "Every word is extracted with its bounding box. Ledger columns are anchored to the header geometry — numbers by their right edge, text by its left — so a debit can never drift into the credit column because of reading order.",
    spec: ["x0 / x1 / top / bottom per token", "right-aligned numeric anchors", "wrapped descriptions folded by line gap"],
  },
  {
    icon: Sigma,
    title: "Deterministic Balance Proof",
    body: "Each row is checked against the balance printed on the row above it, which isolates a misread or altered amount to the exact row. Then the full statement must reconcile: opening + inflows − outflows = closing.",
    spec: ["Decimal arithmetic, never floats", "row-level chain + global proof", "diagnoses sign flips & transpositions"],
  },
  {
    icon: Landmark,
    title: "European Format Support",
    body: "Built for Nordic and EU statements: NOK, SEK, DKK, EUR and PLN, comma decimals, space or dot grouping, trailing minus signs, and dates as DD.MM.YYYY, DD/MM/YYYY or YYYY-MM-DD.",
    spec: ["1 250,50 · 1.250,50- · (1,250.50)", "Norwegian, Swedish, German, Polish labels", "IBAN mod-97 validation"],
  },
];

export function Methodology() {
  return (
    <section id="verification" className="scroll-mt-20 border-t border-line bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">How verification works</p>
          <h2 className="mt-2 text-[32px] font-semibold leading-tight tracking-[-0.03em] text-ink">
            Extraction you can audit, not output you have to trust.
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">
            Generic converters guess. SaldoProof treats a bank statement as a closed accounting system and refuses to
            certify a ledger that does not add up.
          </p>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
          {PILLARS.map(({ icon: Icon, title, body, spec }, i) => (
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
