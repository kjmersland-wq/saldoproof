import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import { ShareBar } from "@/components/share/ShareBar";
import { getGuides } from "@/content/guides";
import { getDictionary } from "@/dictionaries";
import { getLegal } from "@/dictionaries/legal";
import { type Locale, localePath, t } from "@/lib/i18n";
import { LEGAL_DOCS, OPERATOR } from "@/lib/legal";
import { LogoMark } from "./Logo";

export function Footer({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const legal = getLegal(locale);
  const base = localePath(locale) === "/" ? "" : localePath(locale);
  const { ui } = getGuides(locale);

  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-10 text-[12.5px] text-muted sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xl space-y-3">
            <div className="flex items-center gap-2.5">
              <LogoMark className="h-5 w-5" />
              <span className="font-medium text-ink">SaldoProof</span>
              <span className="text-subtle">·</span>
              <span>{dict.footer.tagline}</span>
            </div>
            <p className="leading-relaxed">{t(legal.footer.developedBy, { name: OPERATOR.name })}</p>
            <p className="leading-relaxed">{legal.footer.payments}</p>
            <p>
              <a href={`mailto:${OPERATOR.email}`} className="transition-colors hover:text-ink">
                {OPERATOR.email}
              </a>
            </p>
            <ShareBar className="pt-3" />
          </div>
          <div className="flex flex-col gap-3 md:items-end">
            <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2">
              <a href={`${base}/${ui.hub.slug}`} className="font-medium text-ink-soft transition-colors hover:text-ink">
                {ui.hub.name}
              </a>
              <a href={`${base}/contact`} className="font-medium text-ink-soft transition-colors hover:text-ink">
                {dict.contact.navLabel}
              </a>
              {LEGAL_DOCS.map((doc) => (
                <a key={doc} href={`${base}/legal/${doc}`} className="transition-colors hover:text-ink">
                  {legal.footer.links[doc]}
                </a>
              ))}
            </nav>
            <LanguageSwitcher className="-mx-1" />
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-2 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <span>{dict.footer.privacy}</span>
          <span className="num">NOK · SEK · DKK · EUR · PLN</span>
          <span className="num">© 2026 {OPERATOR.name}</span>
        </div>
      </div>
    </footer>
  );
}
