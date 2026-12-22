import { Lock } from "lucide-react";
import { LanguageSelect, LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import { getGuides, guidePath } from "@/content/guides";
import type { Dictionary } from "@/dictionaries/en";
import { type Locale, localePath } from "@/lib/i18n";
import { Logo } from "./Logo";
import { ProBadge } from "./ProBadge";

export function TopBar({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const home = localePath(locale);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/85 backdrop-blur-md supports-[backdrop-filter]:bg-canvas/70">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <div className="flex min-w-0 items-center gap-4">
          <Logo href={home} />
          <span className="hidden items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-surface px-2.5 py-1 text-[11.5px] font-medium text-ink-soft 2xl:inline-flex">
            <Lock className="h-3 w-3 text-muted" strokeWidth={2.25} />
            {dict.nav.zeroRetention}
          </span>
          <ProBadge />
        </div>
        <div className="flex items-center gap-1">
          <nav className="flex items-center text-[13.5px] font-medium text-muted">
            <a href={`${home}#verification`} className="whitespace-nowrap rounded-md px-2.5 py-2 transition-colors hover:text-ink">
              <span className="hidden md:inline">{dict.nav.how}</span>
              <span className="md:hidden">{dict.nav.howShort}</span>
            </a>
            <a href={`${home}#pricing`} className="hidden whitespace-nowrap rounded-md px-2.5 py-2 transition-colors hover:text-ink sm:inline">
              {dict.nav.pricing}
            </a>
            <a href={guidePath(locale, "hub")} className="hidden whitespace-nowrap rounded-md px-2.5 py-2 transition-colors hover:text-ink md:inline">
              {getGuides(locale).ui.hub.name}
            </a>
          </nav>
          <LanguageSwitcher wrap={false} className="ml-2 hidden lg:flex" />
          <LanguageSelect className="ml-1 lg:hidden" />
          <a
            href={`${home}#verify`}
            className="ml-3 hidden whitespace-nowrap rounded-lg bg-navy px-3.5 py-2 text-[13px] font-semibold text-white shadow-sm transition-colors hover:bg-navy-hover xl:inline-flex"
          >
            {dict.nav.cta}
          </a>
        </div>
      </div>
    </header>
  );
}
