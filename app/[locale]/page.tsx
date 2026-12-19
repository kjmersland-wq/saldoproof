import { notFound } from "next/navigation";
import { Footer } from "@/components/site/Footer";
import { HeroIntro } from "@/components/site/HeroIntro";
import { Methodology } from "@/components/site/Methodology";
import { Pricing } from "@/components/site/Pricing";
import { TopBar } from "@/components/site/TopBar";
import { Verifier } from "@/components/verifier/Verifier";
import { getDictionary } from "@/dictionaries";
import { isLocale } from "@/lib/i18n";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  return (
    <div id="top" className="flex min-h-full flex-col">
      <TopBar locale={locale} dict={dict} />
      <main className="flex-1">
        <Verifier intro={<HeroIntro dict={dict} />} />
        <Methodology dict={dict} />
        <Pricing locale={locale} dict={dict} />
      </main>
      <Footer locale={locale} />
    </div>
  );
}
