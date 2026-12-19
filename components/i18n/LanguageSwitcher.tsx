"use client";

import { usePathname, useRouter } from "next/navigation";
import { LOCALE_META, LOCALES, type Locale, localePath } from "@/lib/i18n";
import { useI18n } from "./I18nProvider";

/** Path of the current page without its locale prefix, e.g. "/no/legal/privacy" -> "/legal/privacy". */
function suffixOf(pathname: string): string {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length && (LOCALES as readonly string[]).includes(parts[0])) parts.shift();
  return parts.length ? `/${parts.join("/")}` : "";
}

export function hrefFor(locale: Locale, pathname: string): string {
  const base = localePath(locale);
  const suffix = suffixOf(pathname);
  return suffix ? `${base === "/" ? "" : base}${suffix}` : base;
}

export function LanguageSwitcher({ className = "", wrap = true }: { className?: string; wrap?: boolean }) {
  const { locale, dict } = useI18n();
  const pathname = usePathname() ?? "/";
  const router = useRouter();

  return (
    <nav aria-label={dict.nav.language} className={`flex items-center gap-x-0.5 gap-y-1 ${wrap ? "flex-wrap" : "flex-nowrap whitespace-nowrap"} ${className}`}>
      {LOCALES.map((l, i) => {
        const href = hrefFor(l, pathname);
        const active = l === locale;
        return (
          <span key={l} className="flex items-center">
            {i > 0 && <span className="px-0.5 text-subtle/70" aria-hidden="true">·</span>}
            <a
              href={href}
              hrefLang={LOCALE_META[l].hreflang}
              lang={LOCALE_META[l].hreflang}
              aria-current={active ? "true" : undefined}
              title={LOCALE_META[l].name}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                e.preventDefault();
                // Client-side navigation keeps the in-memory verification result and the scroll anchor.
                router.push(href + window.location.hash, { scroll: false });
              }}
              className={`num rounded px-1 py-0.5 text-[11px] font-medium tracking-wide transition-colors ${
                active ? "text-ink" : "text-subtle hover:text-ink"
              }`}
            >
              {LOCALE_META[l].label}
            </a>
          </span>
        );
      })}
    </nav>
  );
}
