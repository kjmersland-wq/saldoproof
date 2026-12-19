import type { Metadata } from "next";
import { LOCALE_META, LOCALES, type Locale, localeUrl, SITE_URL } from "./i18n";

/** Absolute URL of `suffix` (e.g. "/legal/privacy") in `locale`. */
export function pageUrl(locale: Locale, suffix = ""): string {
  const base = localeUrl(locale);
  return suffix ? `${base.replace(/\/$/, "")}${suffix}` : base;
}

/** hreflang alternates for every locale plus x-default (English at the root). */
export function alternates(locale: Locale, suffix = ""): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const l of LOCALES) languages[LOCALE_META[l].hreflang] = pageUrl(l, suffix);
  languages["x-default"] = suffix ? `${SITE_URL}${suffix}` : SITE_URL;
  return { canonical: pageUrl(locale, suffix), languages };
}

/** Social card for a locale (1200×630 PNG, see app/og/[file]/route.tsx). */
export function socialImage(locale: Locale, alt: string) {
  return { url: `${SITE_URL}/og/${locale}.png`, width: 1200, height: 630, type: "image/png", alt };
}

/**
 * hreflang alternates for a page that exists only in some locales, given its slug per locale.
 * x-default points to the English version when there is one.
 */
export function partialAlternates(locale: Locale, slugs: Partial<Record<Locale, string>>): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const l of LOCALES) {
    const slug = slugs[l];
    if (slug) languages[LOCALE_META[l].hreflang] = pageUrl(l, `/${slug}`);
  }
  if (slugs.en) languages["x-default"] = pageUrl("en", `/${slugs.en}`);
  return { canonical: pageUrl(locale, `/${slugs[locale]}`), languages };
}
