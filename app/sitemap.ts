import type { MetadataRoute } from "next";
import { LOCALE_META, LOCALES } from "@/lib/i18n";
import { LEGAL_DOCS, OPERATOR } from "@/lib/legal";
import { pageUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const suffixes = ["", "/contact", ...LEGAL_DOCS.map((d) => `/legal/${d}`)];
  return suffixes.flatMap((suffix) =>
    LOCALES.map((locale) => ({
      url: pageUrl(locale, suffix),
      lastModified: OPERATOR.lastUpdated,
      changeFrequency: suffix ? ("yearly" as const) : ("monthly" as const),
      priority: suffix ? 0.3 : 1,
      alternates: {
        languages: Object.fromEntries(LOCALES.map((l) => [LOCALE_META[l].hreflang, pageUrl(l, suffix)])),
      },
    })),
  );
}
