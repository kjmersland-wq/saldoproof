"use client";

import { usePathname, useRouter } from "next/navigation";
import { LOCALE_META, LOCALES, type Locale, localePath } from "@/lib/i18n";
import { useI18n } from "./I18nProvider";
import { usePageAlternates } from "./PageAlternates";

/** Path of the current page without its locale prefix, e.g. "/no/legal/privacy" -> "/legal/privacy". */
function suffixOf(pathname: string): string {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length && (LOCALES as readonly string[]).includes(parts[0])) parts.shift();
  return parts.length ? `/${parts.join("/")}` : "";
}

export function hrefFor(locale: Locale, pathname: string, alternates?: Partial<Record<Locale, string>> | null): string {
  const mapped = alternates?.[locale];
  if (mapped) return mapped;
  const base = localePath(locale);
  const suffix = suffixOf(pathname);
  return suffix ? `${base === "/" ? "" : base}${suffix}` : base;
}

export function LanguageSwitcher({ className = "", wrap = true }: { className?: string; wrap?: boolean }) {
  const { locale, dict } = useI18n();
  const pathname = usePathname() ?? "/";
  const router = useRouter();
  const alternates = usePageAlternates();

  return (
    <nav aria-label={dict.nav.language} className={`flex items-center gap-x-0.5 gap-y-1 ${wrap ? "flex-wrap" : "flex-nowrap whitespace-nowrap"} ${className}`}>
      {LOCALES.map((l, i) => {
        const href = hrefFor(l, pathname, alternates);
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

/** Compact native picker for small screens, where the full EN · NO · … row doesn't fit the top bar. */
export function LanguageSelect({ className = "" }: { className?: string }) {
  const { locale, dict } = useI18n();
  const pathname = usePathname() ?? "/";
  const router = useRouter();
  const alternates = usePageAlternates();
  return (
    <label
      className={`relative inline-flex h-9 items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 text-[12px] font-medium text-ink-soft focus-within:border-ink ${className}`}
    >
      <span className="sr-only">{dict.nav.language}</span>
      <span className="num" aria-hidden="true">
        {LOCALE_META[locale].label}
      </span>
      <svg className="h-3 w-3 text-muted" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M3 4.5 6 7.5 9 4.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {/* The native picker sits invisibly on top, so phones show their own language list. */}
      <select
        value={locale}
        onChange={(e) => router.push(hrefFor(e.target.value as Locale, pathname, alternates) + window.location.hash, { scroll: false })}
        className="absolute inset-0 cursor-pointer appearance-none opacity-0"
      >
        {LOCALES.map((l) => (
          <option key={l} value={l} lang={LOCALE_META[l].hreflang}>
            {LOCALE_META[l].name} ({LOCALE_META[l].label})
          </option>
        ))}
      </select>
    </label>
  );
}
