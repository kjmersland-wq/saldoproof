/**
 * Polar.sh checkout (Polar is merchant of record, backed by Stripe).
 *
 *  NEXT_PUBLIC_POLAR_PRO_CHECKOUT_URL    Polar checkout link for Pro  (€29/month)
 *  NEXT_PUBLIC_POLAR_FIRM_CHECKOUT_URL   Polar checkout link for Firm (€99/month)
 *
 * We redirect to the hosted checkout and pass the UI language, light theme and
 * attribution (utm_*), which Polar copies to the order/subscription metadata.
 * After payment Polar emails a licence key; it is activated in the export modal.
 */

import { LOCALE_META, type Locale } from "./i18n";
import type { Plan } from "./license";

export const PRICES: Record<Plan, string> = { pro: "€29", firm: "€99" };

const CHECKOUT_URLS: Record<Plan, string | undefined> = {
  pro: process.env.NEXT_PUBLIC_POLAR_PRO_CHECKOUT_URL,
  firm: process.env.NEXT_PUBLIC_POLAR_FIRM_CHECKOUT_URL,
};

export function checkoutUrl(plan: Plan, locale: Locale): string | null {
  const base = CHECKOUT_URLS[plan];
  if (!base) return null;
  try {
    const url = new URL(base);
    url.searchParams.set("locale", LOCALE_META[locale].checkout);
    url.searchParams.set("theme", "light");
    url.searchParams.set("utm_source", "saldoproof.com");
    url.searchParams.set("utm_medium", "app");
    url.searchParams.set("utm_campaign", plan);
    url.searchParams.set("utm_content", locale);
    return url.toString();
  } catch {
    return null;
  }
}

/** Redirects to Polar. Returns false when no checkout link is configured yet. */
export function startCheckout(plan: Plan, locale: Locale): boolean {
  const url = checkoutUrl(plan, locale);
  if (!url) return false;
  window.location.assign(url);
  return true;
}
