import type { Locale } from "@/lib/i18n";
import { da } from "./da";
import { de } from "./de";
import { en, type Dictionary } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { nl } from "./nl";
import { no } from "./no";
import { pl } from "./pl";
import { sv } from "./sv";

export type { Dictionary };

const DICTIONARIES: Record<Locale, Dictionary> = { en, no, sv, da, pl, de, fr, es, nl };

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}
