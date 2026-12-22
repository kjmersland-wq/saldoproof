import type { MetadataRoute } from "next";
import { allGuidePaths, counterparts } from "@/content/guides";
import { LOCALE_META, LOCALES } from "@/lib/i18n";
import { LEGAL_DOCS, OPERATOR } from "@/lib/legal";
import { pageUrl } from "@/lib/seo";

/**
 * Dates of the last real content change. Update them together with the content: search engines
 * stop trusting lastmod when it doesn't match the page. Guides carry their own `updated` date.
 */
const HOME_UPDATED = "2026-12-22";
const HUB_UPDATED = "2026-12-22";
const GUIDES_PUBLISHED = "2026-12-19";

export default function sitemap(): MetadataRoute.Sitemap {
  const everyLocale = (suffix: string) => ({
    ...Object.fromEntries(LOCALES.map((l) => [LOCALE_META[l].hreflang, pageUrl(l, suffix)])),
    "x-default": pageUrl("en", suffix),
  });

  const home = LOCALES.map((locale) => ({
    url: pageUrl(locale),
    lastModified: HOME_UPDATED,
    changeFrequency: "weekly" as const,
    priority: 1,
    alternates: { languages: everyLocale("") },
  }));

  const guides = allGuidePaths().map(({ locale, slug, key, updated }) => {
    const slugs = counterparts(key);
    const languages: Record<string, string> = {};
    for (const l of LOCALES) if (slugs[l]) languages[LOCALE_META[l].hreflang] = pageUrl(l, `/${slugs[l]}`);
    if (slugs.en) languages["x-default"] = pageUrl("en", `/${slugs.en}`);
    return {
      url: pageUrl(locale, `/${slug}`),
      lastModified: key === "hub" ? HUB_UPDATED : (updated ?? GUIDES_PUBLISHED),
      changeFrequency: "monthly" as const,
      priority: key === "hub" ? 0.7 : 0.8,
      alternates: { languages },
    };
  });

  const secondary = ["/contact", ...LEGAL_DOCS.map((d) => `/legal/${d}`)].flatMap((suffix) =>
    LOCALES.map((locale) => ({
      url: pageUrl(locale, suffix),
      lastModified: OPERATOR.lastUpdated,
      changeFrequency: "yearly" as const,
      priority: 0.3,
      alternates: { languages: everyLocale(suffix) },
    })),
  );

  return [...home, ...guides, ...secondary];
}
