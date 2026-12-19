import { Lock } from "lucide-react";
import { Logo } from "./Logo";

export function TopBar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/85 backdrop-blur-md supports-[backdrop-filter]:bg-canvas/70">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <div className="flex items-center gap-5">
          <Logo />
          <span className="hidden items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-1 text-[11.5px] font-medium text-ink-soft md:inline-flex">
            <Lock className="h-3 w-3 text-muted" strokeWidth={2.25} />
            Zero-Retention In-Memory Processing
          </span>
        </div>
        <nav className="flex items-center gap-1 text-[13.5px] font-medium text-muted">
          <a href="#verification" className="whitespace-nowrap rounded-md px-3 py-2 transition-colors hover:text-ink">
            <span className="hidden sm:inline">How Verification Works</span>
            <span className="sm:hidden">How it works</span>
          </a>
          <a href="#pricing" className="rounded-md px-3 py-2 transition-colors hover:text-ink">
            Pricing
          </a>
          <a
            href="#verify"
            className="ml-2 hidden rounded-lg bg-navy px-3.5 py-2 text-[13px] font-semibold text-white shadow-sm transition-colors hover:bg-navy-hover sm:inline-flex"
          >
            Verify a statement
          </a>
        </nav>
      </div>
    </header>
  );
}
