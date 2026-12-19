/** Locale registry shared by server and client code. */

export const LOCALES = ["en", "no", "sv", "da", "pl", "de", "fr", "es", "nl"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";
/** Vercel serves www and 308-redirects the apex to it, so every canonical URL uses www. */
export const SITE_URL = "https://www.saldoproof.com";

export type SampleCode = "nok" | "sek" | "dkk" | "eur" | "pln";

interface LocaleMeta {
  /** Short label for the switcher. */
  label: string;
  /** Endonym, used as accessible name. */
  name: string;
  /** <html lang> and hreflang value. */
  hreflang: string;
  /** Open Graph locale. */
  og: string;
  /** BCP 47 tag passed to Polar checkout. */
  checkout: string;
  /** Sample statement highlighted by default. */
  sample: SampleCode;
  /** How dates are shown in the UI. */
  date: "dmy-dot" | "dmy-slash" | "dmy-dash" | "iso";
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  en: { label: "EN", name: "English", hreflang: "en", og: "en_GB", checkout: "en", sample: "eur", date: "dmy-slash" },
  no: { label: "NO", name: "Norsk", hreflang: "no", og: "nb_NO", checkout: "nb", sample: "nok", date: "dmy-dot" },
  sv: { label: "SV", name: "Svenska", hreflang: "sv", og: "sv_SE", checkout: "sv", sample: "sek", date: "iso" },
  da: { label: "DA", name: "Dansk", hreflang: "da", og: "da_DK", checkout: "da", sample: "dkk", date: "dmy-dot" },
  pl: { label: "PL", name: "Polski", hreflang: "pl", og: "pl_PL", checkout: "pl", sample: "pln", date: "dmy-dot" },
  de: { label: "DE", name: "Deutsch", hreflang: "de", og: "de_DE", checkout: "de", sample: "eur", date: "dmy-dot" },
  fr: { label: "FR", name: "Français", hreflang: "fr", og: "fr_FR", checkout: "fr", sample: "eur", date: "dmy-slash" },
  es: { label: "ES", name: "Español", hreflang: "es", og: "es_ES", checkout: "es", sample: "eur", date: "dmy-slash" },
  nl: { label: "NL", name: "Nederlands", hreflang: "nl", og: "nl_NL", checkout: "nl", sample: "eur", date: "dmy-dash" },
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** Public path for a locale: English lives at the root. */
export function localePath(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? "/" : `/${locale}`;
}

export function localeUrl(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? SITE_URL : `${SITE_URL}/${locale}`;
}

/** "{n} rows" + {n: 3} -> "3 rows". Unknown placeholders are left intact. */
export function t(template: string, vars: Record<string, string | number> = {}): string {
  return template.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}

export interface PluralForms {
  one: string;
  few?: string;
  many?: string;
  other: string;
}

const pluralRules = new Map<string, Intl.PluralRules>();

/** CLDR plural selection (Polish needs one/few/many). */
export function plural(locale: Locale, n: number, forms: PluralForms, vars: Record<string, string | number> = {}): string {
  const tag = LOCALE_META[locale].hreflang;
  let rules = pluralRules.get(tag);
  if (!rules) {
    rules = new Intl.PluralRules(tag);
    pluralRules.set(tag, rules);
  }
  const cat = rules.select(n) as keyof PluralForms;
  const template = forms[cat] ?? forms.other;
  return t(template, { n, ...vars });
}
