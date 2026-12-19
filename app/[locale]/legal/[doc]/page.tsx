import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/site/Footer";
import { TopBar } from "@/components/site/TopBar";
import { getDictionary } from "@/dictionaries";
import { getLegal } from "@/dictionaries/legal";
import { isLocale, type Locale, LOCALES, t } from "@/lib/i18n";
import { isLegalDoc, LEGAL_DOCS, OPERATOR } from "@/lib/legal";
import { alternates } from "@/lib/seo";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => LEGAL_DOCS.map((doc) => ({ locale, doc })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/legal/[doc]">): Promise<Metadata> {
  const { locale, doc } = await params;
  if (!isLocale(locale) || !isLegalDoc(doc)) return {};
  const page = getLegal(locale).docs[doc];
  return {
    title: `${page.title} — SaldoProof`,
    description: page.description,
    alternates: alternates(locale, `/legal/${doc}`),
  };
}

function fill(text: string, locale: Locale) {
  return t(text, {
    name: OPERATOR.name,
    email: OPERATOR.email,
    date: new Intl.DateTimeFormat(locale === "no" ? "nb" : locale, { dateStyle: "long" }).format(
      new Date(`${OPERATOR.lastUpdated}T00:00:00Z`),
    ),
  });
}

/** Turns the contact email inside a paragraph into a mailto link. */
function Paragraph({ text }: { text: string }) {
  const at = text.indexOf(OPERATOR.email);
  if (at < 0) return <p>{text}</p>;
  return (
    <p>
      {text.slice(0, at)}
      <a href={`mailto:${OPERATOR.email}`} className="text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
        {OPERATOR.email}
      </a>
      {text.slice(at + OPERATOR.email.length)}
    </p>
  );
}

// Legal pages are fully prerendered for every locale × document; navigation into them
// may block on the (static) payload, which keeps unknown documents a real HTTP 404.
export const instant = false;

export default async function LegalPage({ params }: PageProps<"/[locale]/legal/[doc]">) {
  const { locale, doc } = await params;
  if (!isLocale(locale) || !isLegalDoc(doc)) notFound();
  const dict = getDictionary(locale);
  const legal = getLegal(locale);
  const page = legal.docs[doc];

  return (
    <div id="top" className="flex min-h-full flex-col">
      <TopBar locale={locale} dict={dict} />
      <main className="flex-1">
        <article className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
          <h1 className="text-[32px] font-semibold tracking-[-0.02em] text-ink sm:text-[38px]">{page.title}</h1>
          <p className="mt-3 text-[14px] text-muted">{fill(legal.updated, locale)}</p>
          <div className="mt-10 space-y-9">
            {page.sections.map((s) => (
              <section key={s.h}>
                <h2 className="text-[16px] font-semibold text-ink">{s.h}</h2>
                <div className="mt-2.5 space-y-3 text-[14.5px] leading-relaxed text-ink-soft">
                  {s.p.map((p) => (
                    <Paragraph key={p} text={fill(p, locale)} />
                  ))}
                </div>
              </section>
            ))}
            {doc === "imprint" && OPERATOR.address && (
              <section>
                <h2 className="text-[16px] font-semibold text-ink">{legal.addressLabel}</h2>
                <p className="mt-2.5 text-[14.5px] text-ink-soft">{OPERATOR.address}</p>
              </section>
            )}
          </div>
        </article>
      </main>
      <Footer locale={locale} />
    </div>
  );
}
