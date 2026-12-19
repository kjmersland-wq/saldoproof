/**
 * MMPboard analytics (https://www.mmpboard.com). The tracker script is loaded in the root
 * layout; clicks on elements with `data-mmp-click` are recorded automatically, and custom
 * events go through `track()`. Never pass statement contents, amounts, account numbers or
 * licence keys here.
 */
export const MMP_SITE_KEY = process.env.NEXT_PUBLIC_MMP_SITE_KEY || "mmp_3988d134b2dcc7dbfcfcfa6a";
export const MMP_SCRIPT_SRC = "https://www.mmpboard.com/t.js";

type Props = Record<string, string | number | boolean | null>;

declare global {
  interface Window {
    mmp?: (name: string, props?: Props) => void;
  }
}

export function track(name: string, props?: Props): void {
  try {
    if (typeof window !== "undefined" && typeof window.mmp === "function") window.mmp(name, props);
  } catch {
    /* analytics must never break the app */
  }
}
