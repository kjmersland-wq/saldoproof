import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/site/Footer";
import { TopBar } from "@/components/site/TopBar";
import { getDictionary } from "@/dictionaries";
import { getLegal } from "@/dictionaries/legal";
import { isLocale, type Locale, LOCALE_META, localePath, t } from "@/lib/i18n";
import { type LegalDoc, OPERATOR } from "@/lib/legal";
import { alternates, pageUrl, socialImage } from "@/lib/seo";

type LocaleParams = Promise<{ locale: string }>;

export async function legalMetadata(params: LocaleParams, doc: LegalDoc): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const page = getLegal(locale).docs[doc];
  return {
    title: `${page.title} — SaldoProof`,
    description: page.description,
    alternates: alternates(locale, `/legal/${doc}`),
    openGraph: {
      title: `${page.title} — SaldoProof`,
      description: page.description,
      url: pageUrl(locale, `/legal/${doc}`),
      siteName: "SaldoProof",
      type: "website",
      locale: LOCALE_META[locale].og,
      images: [socialImage(locale, getDictionary(locale).og.alt)],
    },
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

/** One legal document in one locale. Each document has its own static route, so unknown ones are a plain 404. */
export async function LegalPage({ params, doc }: { params: LocaleParams; doc: LegalDoc }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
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
            {doc === "imprint" && (
              <section>
                <h2 className="text-[16px] font-semibold text-ink">{dict.contact.title}</h2>
                <p className="mt-2.5 text-[14.5px] text-ink-soft">
                  <a
                    href={`${localePath(locale) === "/" ? "" : localePath(locale)}/contact`}
                    className="text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
                  >
                    {`saldoproof.com${localePath(locale) === "/" ? "" : localePath(locale)}/contact`}
                  </a>
                </p>
              </section>
            )}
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
