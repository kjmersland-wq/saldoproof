import { LOCALE_META, type Locale } from "./i18n";

/** European presentation of the engine's canonical values. */

const LOCALE_BY_CURRENCY: Record<string, string> = {
  NOK: "nb-NO",
  SEK: "sv-SE",
  DKK: "da-DK",
  EUR: "de-DE",
  PLN: "pl-PL",
  CHF: "de-CH",
  GBP: "en-GB",
  ISK: "is-IS",
};

const formatters = new Map<string, Intl.NumberFormat>();

export function localeFor(currency: string | null | undefined): string {
  return LOCALE_BY_CURRENCY[currency ?? ""] ?? "nb-NO";
}

/** "1250.50" -> "1 250,50" (nb-NO) / "1.250,50" (de-DE). Uses ASCII minus for crisp mono alignment. */
export function money(value: string | null | undefined, currency?: string | null, opts?: { signed?: boolean }): string {
  if (value === null || value === undefined || value === "") return "—";
  const locale = localeFor(currency);
  let f = formatters.get(locale);
  if (!f) {
    f = new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: true });
    formatters.set(locale, f);
  }
  const n = Number(value);
  const body = f.format(Math.abs(n)).replace(/[\u00a0\u202f]/g, "\u2009");
  if (n < 0) return `-${body}`;
  if (opts?.signed && n > 0) return `+${body}`;
  return body;
}

/** ISO date in the UI locale's customary numeric form. */
export function euDate(iso: string | null | undefined, locale: Locale = "en"): string {
  if (!iso) return "—";
  const [y, m, d] = iso.split("-");
  switch (LOCALE_META[locale].date) {
    case "iso":
      return iso;
    case "dmy-slash":
      return `${d}/${m}/${y}`;
    case "dmy-dash":
      return `${d}-${m}-${y}`;
    default:
      return `${d}.${m}.${y}`;
  }
}

export function formatIban(iban: string | null | undefined): string {
  if (!iban) return "—";
  return iban.replace(/(.{4})/g, "$1 ").trim();
}

export function isZero(value: string | null | undefined): boolean {
  return value !== null && value !== undefined && Math.abs(Number(value)) < 0.005;
}
