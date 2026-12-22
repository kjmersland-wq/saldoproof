import { notFound } from "next/navigation";
import { HomeGuides } from "@/components/guides/GuidePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { ExportPreview } from "@/components/site/ExportPreview";
import { Footer } from "@/components/site/Footer";
import { HeroIntro } from "@/components/site/HeroIntro";
import { Methodology } from "@/components/site/Methodology";
import { Pricing } from "@/components/site/Pricing";
import { TopBar } from "@/components/site/TopBar";
import { Verifier } from "@/components/verifier/Verifier";
import { getDictionary } from "@/dictionaries";
import { getGuides } from "@/content/guides";
import { isLocale } from "@/lib/i18n";
import { faqPage, graph, organization, softwareApplication, website } from "@/lib/schema";
import { pageUrl } from "@/lib/seo";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const data = graph(
    organization(),
    website(locale),
    softwareApplication(locale, dict.meta.description),
    faqPage(pageUrl(locale), getGuides(locale).ui.homeFaq.items),
  );
  return (
    <div id="top" className="flex min-h-full flex-col">
      <JsonLd data={data} />
      <TopBar locale={locale} dict={dict} />
      <main className="flex-1">
        <Verifier intro={<HeroIntro dict={dict} />} />
        <ExportPreview locale={locale} dict={dict} />
        <Methodology locale={locale} dict={dict} />
        <Pricing locale={locale} dict={dict} />
        <HomeGuides locale={locale} />
      </main>
      <Footer locale={locale} />
    </div>
  );
}
