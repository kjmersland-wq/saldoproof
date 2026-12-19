import { Mail } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/contact/ContactForm";
import { Footer } from "@/components/site/Footer";
import { TopBar } from "@/components/site/TopBar";
import { getDictionary } from "@/dictionaries";
import { isLocale, LOCALE_META } from "@/lib/i18n";
import { OPERATOR } from "@/lib/legal";
import { alternates, pageUrl, socialImage } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const title = `${dict.contact.title} — SaldoProof`;
  return {
    title,
    description: dict.contact.description,
    alternates: alternates(locale, "/contact"),
    openGraph: {
      title,
      description: dict.contact.description,
      url: pageUrl(locale, "/contact"),
      siteName: "SaldoProof",
      type: "website",
      locale: LOCALE_META[locale].og,
      images: [socialImage(locale, dict.og.alt)],
    },
  };
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const c = dict.contact;

  return (
    <div id="top" className="flex min-h-full flex-col">
      <TopBar locale={locale} dict={dict} />
      <main className="flex-1">
        <div className="mx-auto grid max-w-5xl gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <h1 className="text-[32px] font-semibold tracking-[-0.02em] text-ink sm:text-[38px]">{c.title}</h1>
            <p className="mt-4 text-[15.5px] leading-relaxed text-muted">{c.lead}</p>
            <a
              href={`mailto:${OPERATOR.email}`}
              className="mt-8 inline-flex items-center gap-2.5 rounded-lg border border-line bg-surface px-3.5 py-2.5 text-[13.5px] font-medium text-ink-soft shadow-sm transition-colors hover:border-ink hover:text-ink"
            >
              <Mail className="h-4 w-4 text-muted" />
              {OPERATOR.email}
            </a>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-8">
            <ContactForm />
          </div>
        </div>
      </main>
      <Footer locale={locale} />
    </div>
  );
}
