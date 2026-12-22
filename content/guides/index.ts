import { LOCALES, type Locale, localePath } from "@/lib/i18n";
import { da } from "./da";
import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { nl } from "./nl";
import { no } from "./no";
import { pl } from "./pl";
import { sv } from "./sv";
import type { FaqItem, Guide, LocaleGuides } from "./types";

export type { FaqItem, Guide, LocaleGuides };

const GUIDES: Record<Locale, LocaleGuides> = { en, no, sv, da, pl, de, fr, es, nl };

export function getGuides(locale: Locale): LocaleGuides {
  return GUIDES[locale];
}

export function findGuide(locale: Locale, slug: string): Guide | undefined {
  return GUIDES[locale].guides.find((g) => g.slug === slug);
}

/** Path of the guide with `key` in `locale`, e.g. "/no/kontoutskrift-til-excel". */
export function guidePath(locale: Locale, key: string): string {
  const { ui, guides } = GUIDES[locale];
  const slug = key === "hub" ? ui.hub.slug : guides.find((g) => g.key === key)?.slug;
  if (!slug) throw new Error(`No guide "${key}" in ${locale}`);
  return `${localePath(locale).replace(/\/$/, "")}/${slug}`;
}

/** Slug of the page with `key` in every locale that has one ("hub" = the guides index). */
export function counterparts(key: string): Partial<Record<Locale, string>> {
  const out: Partial<Record<Locale, string>> = {};
  for (const l of LOCALES) {
    const slug = key === "hub" ? GUIDES[l].ui.hub.slug : GUIDES[l].guides.find((g) => g.key === key)?.slug;
    if (slug) out[l] = slug;
  }
  return out;
}

/** Every (locale, slug) pair served by app/[locale]/[slug]. */
export function allGuidePaths(): { locale: Locale; slug: string; key: string; updated?: string }[] {
  return LOCALES.flatMap((locale) => [
    { locale, slug: GUIDES[locale].ui.hub.slug, key: "hub" },
    ...GUIDES[locale].guides.map((g) => ({ locale, slug: g.slug, key: g.key, updated: g.updated })),
  ]);
}
