"use client";

import { createContext, type ReactNode, useContext } from "react";
import type { Dictionary } from "@/dictionaries/en";
import type { Locale } from "@/lib/i18n";

interface I18n {
  locale: Locale;
  dict: Dictionary;
}

const Ctx = createContext<I18n | null>(null);

export function I18nProvider({ locale, dict, children }: I18n & { children: ReactNode }) {
  return <Ctx.Provider value={{ locale, dict }}>{children}</Ctx.Provider>;
}

export function useI18n(): I18n {
  const v = useContext(Ctx);
  if (!v) throw new Error("useI18n must be used inside <I18nProvider>");
  return v;
}
