import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideHub, GuidePage } from "@/components/guides/GuidePage";
import { allGuidePaths, counterparts, findGuide, getGuides } from "@/content/guides";
import { getDictionary } from "@/dictionaries";
import { isLocale, LOCALE_META } from "@/lib/i18n";
import { pageUrl, partialAlternates, socialImage } from "@/lib/seo";

export function generateStaticParams() {
  return allGuidePaths().map(({ locale, slug }) => ({ locale, slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const { ui } = getGuides(locale);
  const guide = findGuide(locale, slug);
  if (!guide && slug !== ui.hub.slug) notFound();
  const { title, description } = guide ?? ui.hub;
  const url = pageUrl(locale, `/${slug}`);
  return {
    title: { absolute: title },
    description,
    alternates: partialAlternates(locale, counterparts(guide?.key ?? "hub")),
    openGraph: {
      title,
      description,
      url,
      siteName: "SaldoProof",
      type: "article",
      locale: LOCALE_META[locale].og,
      images: [socialImage(locale, getDictionary(locale).og.alt)],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function Page({ params }: PageProps<"/[locale]/[slug]">) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const { ui } = getGuides(locale);
  if (slug === ui.hub.slug) return <GuideHub locale={locale} />;
  const guide = findGuide(locale, slug);
  if (!guide) notFound();
  return <GuidePage locale={locale} guide={guide} />;
}
