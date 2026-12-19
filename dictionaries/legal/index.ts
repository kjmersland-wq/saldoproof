import type { Locale } from "@/lib/i18n";
import type { LegalDictionary } from "@/lib/legal";
import { legalDa } from "./da";
import { legalDe } from "./de";
import { legalEn } from "./en";
import { legalEs } from "./es";
import { legalFr } from "./fr";
import { legalNl } from "./nl";
import { legalNo } from "./no";
import { legalPl } from "./pl";
import { legalSv } from "./sv";

const LEGAL: Record<Locale, LegalDictionary> = {
  en: legalEn,
  no: legalNo,
  sv: legalSv,
  da: legalDa,
  pl: legalPl,
  de: legalDe,
  fr: legalFr,
  es: legalEs,
  nl: legalNl,
};

export function getLegal(locale: Locale): LegalDictionary {
  return LEGAL[locale];
}
