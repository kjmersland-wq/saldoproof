import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { I18nProvider } from "@/components/i18n/I18nProvider";
import { getDictionary } from "@/dictionaries";
import { DEFAULT_LOCALE, isLocale, LOCALE_META, LOCALES, type Locale, SITE_URL } from "@/lib/i18n";
import { MMP_SCRIPT_SRC, MMP_SITE_KEY } from "@/lib/analytics";
import { alternates, pageUrl, socialImage } from "@/lib/seo";
import "../globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

function resolve(value: string): Locale {
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const locale = resolve((await params).locale);
  const { meta, og } = getDictionary(locale);
  const image = socialImage(locale, og.alt);
  return {
    metadataBase: new URL(SITE_URL),
    title: meta.title,
    description: meta.description,
    alternates: alternates(locale),
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: pageUrl(locale),
      siteName: "SaldoProof",
      type: "website",
      locale: LOCALE_META[locale].og,
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => LOCALE_META[l].og),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [image],
    },
    applicationName: "SaldoProof",
    appleWebApp: { capable: true, title: "SaldoProof", statusBarStyle: "default" },
  };
}

export const viewport: Viewport = {
  themeColor: "#FAFAFA",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[locale]">) {
  const locale = resolve((await params).locale);
  return (
    <html lang={LOCALE_META[locale].hreflang} className={`${inter.variable} ${jetbrains.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <I18nProvider locale={locale} dict={getDictionary(locale)}>
          {children}
        </I18nProvider>
        <Script src={MMP_SCRIPT_SRC} data-site={MMP_SITE_KEY} strategy="afterInteractive" />
      </body>
    </html>
  );
}
