import { Footer } from "@/components/site/Footer";
import { HeroIntro } from "@/components/site/HeroIntro";
import { Methodology } from "@/components/site/Methodology";
import { Pricing } from "@/components/site/Pricing";
import { TopBar } from "@/components/site/TopBar";
import { Verifier } from "@/components/verifier/Verifier";

export default function Home() {
  return (
    <div id="top" className="flex min-h-full flex-col">
      <TopBar />
      <main className="flex-1">
        <Verifier intro={<HeroIntro />} />
        <Methodology />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}
