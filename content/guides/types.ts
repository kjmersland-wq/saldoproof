/**
 * Landing pages ("guides") for high-intent search queries, written natively per locale.
 *
 * `key` links equivalent pages across locales (hreflang). Shared keys exist in every
 * locale; bank-specific keys (e.g. "bank-dnb") exist only where that bank is used.
 * Slugs are localized and must be unique within a locale.
 */

export interface GuideSection {
  h: string;
  p: string[];
  list?: string[];
}

/** Question and answer; home page items can point to a page that goes into detail. */
export interface FaqItem {
  q: string;
  a: string;
  /** `to` is a guide key, or one of the fixed pages. */
  link?: { to: "excel" | "contact" | "privacy"; label: string };
}

export interface Guide {
  key: string;
  /** ISO date of the last content change, for the sitemap. Defaults to GUIDES_PUBLISHED. */
  updated?: string;
  slug: string;
  /** <title>, ~60 characters, keyword first. */
  title: string;
  /** Meta description, ~150 characters. */
  description: string;
  /** Short name for breadcrumbs, cards and links. */
  name: string;
  eyebrow: string;
  h1: string;
  lead: string;
  sections: GuideSection[];
  /** Numbered how-to steps. */
  steps?: { h: string; items: string[] };
  faq: { q: string; a: string }[];
}

export interface GuideUi {
  hub: { slug: string; title: string; description: string; h1: string; lead: string; name: string };
  labels: {
    home: string;
    guides: string;
    cta: string;
    ctaSecondary: string;
    ctaNote: string;
    faqTitle: string;
    related: string;
    /** Home page links into the guides. */
    checkLink: string;
    accountantsLink: string;
    proofTitle: string;
    proofBody: string;
    bottomTitle: string;
    bottomBody: string;
  };
  /** FAQ shown on the home page (and emitted as FAQPage structured data). */
  homeFaq: { title: string; items: FaqItem[] };
}

export interface LocaleGuides {
  ui: GuideUi;
  guides: Guide[];
}
