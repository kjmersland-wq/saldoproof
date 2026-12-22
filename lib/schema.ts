/** schema.org structured data (JSON-LD) shared by the home page and the guide pages. */
import { PRICES } from "./checkout";
import { LOCALE_META, type Locale, SITE_URL } from "./i18n";
import { OPERATOR } from "./legal";
import { pageUrl } from "./seo";

type Json = Record<string, unknown>;

const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;
const APP_ID = `${SITE_URL}/#software`;

const euros = (price: string) => price.replace(/[^\d.]/g, "");

export function organization(): Json {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: "SaldoProof",
    url: SITE_URL,
    logo: `${SITE_URL}/icons/icon-512.png`,
    email: OPERATOR.email,
    contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: OPERATOR.email },
    founder: { "@type": "Person", name: OPERATOR.name },
  };
}

export function website(locale: Locale): Json {
  return {
    "@type": "WebSite",
    "@id": SITE_ID,
    name: "SaldoProof",
    url: SITE_URL,
    inLanguage: LOCALE_META[locale].hreflang,
    publisher: { "@id": ORG_ID },
  };
}

export function softwareApplication(locale: Locale, description: string): Json {
  const offer = (n: string, price: string, extra: Json = {}) => ({
    "@type": "Offer",
    name: n,
    price,
    priceCurrency: "EUR",
    url: `${pageUrl(locale)}#pricing`,
    ...extra,
  });
  const monthly = { priceSpecification: { "@type": "UnitPriceSpecification", billingDuration: "P1M", unitCode: "MON" } };
  return {
    "@type": "SoftwareApplication",
    "@id": APP_ID,
    name: "SaldoProof",
    description,
    url: pageUrl(locale),
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web browser",
    inLanguage: LOCALE_META[locale].hreflang,
    image: `${SITE_URL}/og/${locale}.png`,
    publisher: { "@id": ORG_ID },
    offers: [
      offer("Free", "0"),
      offer("Pro", euros(PRICES.pro), monthly),
      offer("Firm", euros(PRICES.firm), monthly),
    ],
  };
}

export function faqPage(url: string, items: { q: string; a: string }[]): Json {
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: items.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

export function breadcrumbs(items: { name: string; url: string }[]): Json {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: item.url })),
  };
}

export function webPage(locale: Locale, url: string, name: string, description: string): Json {
  return {
    "@type": "WebPage",
    "@id": url,
    url,
    name,
    description,
    inLanguage: LOCALE_META[locale].hreflang,
    isPartOf: { "@id": SITE_ID },
    about: { "@id": APP_ID },
    publisher: { "@id": ORG_ID },
  };
}

/** One @graph document per page. */
export function graph(...nodes: Json[]): Json {
  return { "@context": "https://schema.org", "@graph": nodes };
}
