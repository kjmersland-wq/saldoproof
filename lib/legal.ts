/**
 * Operator details used in the footer and legal pages.
 *
 * PLACEHOLDERS — replace before launch:
 *  - OPERATOR.email   : the contact address must be a working mailbox.
 *  - OPERATOR.address : postal address in Poland (shown in the legal notice when set).
 * If a sole proprietorship (JDG) is registered later, add the business name and NIP here.
 */
export const OPERATOR = {
  name: "Kjell Mersland",
  email: "contact@saldoproof.com", // PLACEHOLDER
  address: null as string | null, // PLACEHOLDER, e.g. "ul. Przykładowa 1, 00-000 Warszawa, Polska"
  lastUpdated: "2026-12-19",
};

export const LEGAL_DOCS = ["imprint", "privacy", "terms", "cookies"] as const;
export type LegalDoc = (typeof LEGAL_DOCS)[number];

export function isLegalDoc(v: string): v is LegalDoc {
  return (LEGAL_DOCS as readonly string[]).includes(v);
}

export interface LegalSection {
  h: string;
  p: string[];
}

export interface LegalDictionary {
  footer: {
    developedBy: string;
    payments: string;
    links: Record<LegalDoc, string>;
  };
  updated: string;
  addressLabel: string;
  docs: Record<LegalDoc, { title: string; description: string; sections: LegalSection[] }>;
}
