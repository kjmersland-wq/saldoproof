import type { Dictionary } from "@/dictionaries/en";
import { euDate, HEADERS, PROOF_TITLE, proofLines, verifiedLabel } from "@/lib/export";
import { money } from "@/lib/format";
import { LOCALE_META, type Locale, type SampleCode } from "@/lib/i18n";
import type { VerifyResult } from "@/lib/types";
import dkk from "@/public/samples/statement-dkk.result.json";
import eur from "@/public/samples/statement-eur.result.json";
import nok from "@/public/samples/statement-nok.result.json";
import pln from "@/public/samples/statement-pln.result.json";
import sek from "@/public/samples/statement-sek.result.json";

const SAMPLES = { dkk, eur, nok, pln, sek } as unknown as Record<SampleCode, VerifyResult>;
const ROWS = 6;
const NUMERIC_FROM = HEADERS.indexOf("Debit");
const NUMERIC_TO = HEADERS.indexOf("Balance");

const cell = "border-b border-r border-line px-2 py-1.5";
const head = `${cell} bg-canvas text-center text-[10.5px] font-medium text-muted`;

/** Real output of the locale's sample statement, laid out like the XLSX file built in lib/export.ts. */
export function ExportPreview({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const e = dict.exportPreview;
  const result = SAMPLES[LOCALE_META[locale].sample];
  const ccy = result.statement.currency;
  const amount = (v: string | null) => (v === null ? "" : money(v, ccy));

  return (
    <section id="excel" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">{e.eyebrow}</p>
          <h2 className="mt-2 text-[30px] font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-[32px]">{e.title}</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">{e.lead}</p>
        </div>

        <div className="mt-10 grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_330px]">
          <Sheet caption={e.ledger} note={e.fictional}>
            <table lang="en" className="w-full min-w-[840px] border-collapse text-[12px] text-ink-soft">
              <thead>
                <tr aria-hidden="true">
                  <td className={head} />
                  {HEADERS.map((h, i) => (
                    <td key={h} className={head}>
                      {String.fromCharCode(65 + i)}
                    </td>
                  ))}
                </tr>
                <tr className="text-left text-ink">
                  <td aria-hidden="true" className={head}>
                    1
                  </td>
                  {HEADERS.map((h) => (
                    <th key={h} scope="col" className={`${cell} whitespace-nowrap font-semibold`}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {result.transactions.slice(0, ROWS).map((r, i) => (
                  <tr key={r.index}>
                    <td aria-hidden="true" className={head}>
                      {i + 2}
                    </td>
                    {[
                      euDate(r.date),
                      euDate(r.value_date),
                      r.description,
                      r.reference,
                      amount(r.debit),
                      amount(r.credit),
                      amount(r.balance),
                      verifiedLabel(r.row_verified),
                    ].map((v, c) => (
                      <td
                        key={HEADERS[c]}
                        className={`${cell} ${c === 2 ? "min-w-[200px]" : "num whitespace-nowrap"} ${c >= NUMERIC_FROM && c <= NUMERIC_TO ? "text-right" : ""}`}
                      >
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </Sheet>

          <Sheet caption={e.proof} note={e.fictional}>
            <table lang="en" className="w-full border-collapse text-[12px] text-ink-soft">
              <tbody>
                <tr>
                  <th scope="colgroup" colSpan={2} className={`${cell} text-left font-semibold text-ink`}>
                    {PROOF_TITLE}
                  </th>
                </tr>
                {proofLines(result, result.transactions.length).map((l) => (
                  <tr key={l.label}>
                    <th scope="row" className={`${cell} whitespace-nowrap text-left font-normal`}>
                      {l.label}
                    </th>
                    <td className={`${cell} num ${"money" in l ? "text-right" : "break-words"}`}>{"money" in l ? amount(l.money) : l.text}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Sheet>
        </div>
      </div>
    </section>
  );
}

function Sheet({ caption, note, children }: { caption: string; note: string; children: React.ReactNode }) {
  return (
    <figure className="min-w-0 overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
      <figcaption className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 text-[13px] font-semibold text-ink">
        {caption}
        <span className="shrink-0 text-[11.5px] font-normal text-muted">{note}</span>
      </figcaption>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={caption}>
        {children}
      </div>
    </figure>
  );
}
