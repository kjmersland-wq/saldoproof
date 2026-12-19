"use client";

import { createContext, useContext } from "react";
import type { Locale } from "@/lib/i18n";

/**
 * Per-page paths in each locale, for pages whose slug is translated (the guides).
 * The language switcher uses them instead of swapping the locale prefix.
 */
const PageAlternatesContext = createContext<Partial<Record<Locale, string>> | null>(null);

export function PageAlternates({ paths, children }: { paths: Partial<Record<Locale, string>>; children: React.ReactNode }) {
  return <PageAlternatesContext.Provider value={paths}>{children}</PageAlternatesContext.Provider>;
}

export function usePageAlternates() {
  return useContext(PageAlternatesContext);
}
