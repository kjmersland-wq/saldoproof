/**
 * Monetisation seam. Wire Lemon Squeezy or Stripe here without touching UI code.
 *
 *  NEXT_PUBLIC_CHECKOUT_PROVIDER   "lemonsqueezy" | "stripe" (informational)
 *  NEXT_PUBLIC_CHECKOUT_URL_PRO    hosted checkout URL (Lemon Squeezy buy link or Stripe Payment Link)
 *  NEXT_PUBLIC_CHECKOUT_URL_FIRM   hosted checkout URL for the firm plan
 *
 * After purchase the customer receives a licence key. The key is sent as the
 * `X-SaldoProof-License` header on /api/verify, which the Python function
 * validates (see api/_engine/http.py → licence_is_valid).
 */

export type PlanId = "pro" | "firm";

export interface Plan {
  id: PlanId;
  name: string;
  price: string;
  cadence: string;
  blurb: string;
  features: string[];
}

export const PLANS: Plan[] = [
  {
    id: "pro",
    name: "Pro",
    price: "€29",
    cadence: "per month",
    blurb: "For accountants and finance leads reconciling every month.",
    features: [
      "Unlimited rows and multi-page statements",
      "Full CSV and XLSX export with proof sheet",
      "Row-level discrepancy reports",
      "Licence key for API access",
    ],
  },
  {
    id: "firm",
    name: "Firm",
    price: "€99",
    cadence: "per month",
    blurb: "For bureaus handling many clients and entities.",
    features: ["Everything in Pro", "5 seats", "Priority support for new bank layouts", "Invoice billing (EU VAT)"],
  },
];

const CHECKOUT_URLS: Record<PlanId, string | undefined> = {
  pro: process.env.NEXT_PUBLIC_CHECKOUT_URL_PRO,
  firm: process.env.NEXT_PUBLIC_CHECKOUT_URL_FIRM,
};

export function checkoutAvailable(plan: PlanId): boolean {
  return Boolean(CHECKOUT_URLS[plan]);
}

/** Redirects to hosted checkout. Returns false when no provider is configured yet. */
export function startCheckout(plan: PlanId): boolean {
  const url = CHECKOUT_URLS[plan];
  if (!url) return false;
  window.location.assign(url);
  return true;
}

const LICENSE_KEY = "saldoproof.license";

export function getLicense(): string | null {
  if (typeof window === "undefined") return null;
  return window.sessionStorage.getItem(LICENSE_KEY);
}

export function setLicense(key: string | null): void {
  if (key) window.sessionStorage.setItem(LICENSE_KEY, key.trim());
  else window.sessionStorage.removeItem(LICENSE_KEY);
}
