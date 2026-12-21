"use client";

import { Link2 } from "lucide-react";

/** Runs the 3-month chain demo in the verifier at the top of the page. */
export function ChainDemoButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      data-mmp-click="Chain demo from methodology"
      onClick={() => window.dispatchEvent(new CustomEvent("saldoproof:chain-demo"))}
      className="mt-5 inline-flex items-center gap-2 self-start text-left rounded-lg bg-navy px-3.5 py-2 text-[12.5px] font-semibold text-white shadow-sm transition-colors hover:bg-navy-hover"
    >
      <Link2 className="h-3.5 w-3.5" /> {label}
    </button>
  );
}
