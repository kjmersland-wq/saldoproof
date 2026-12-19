import { useId } from "react";

/** The SaldoProof mark: an "=" whose lower stroke resolves into a check — the balance, proven. */
export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 512 512" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1E293B" />
          <stop offset="1" stopColor="#0B1220" />
        </linearGradient>
        <linearGradient id={`${id}-proof`} gradientUnits="userSpaceOnUse" x1="138" y1="0" x2="376" y2="0">
          <stop offset="0.36" stopColor="#FFFFFF" />
          <stop offset="0.52" stopColor="#10B981" />
          <stop offset="1" stopColor="#34D399" />
        </linearGradient>
      </defs>
      <rect width="512" height="512" rx="116" fill={`url(#${id}-bg)`} />
      <rect x="6" y="6" width="500" height="500" rx="110" fill="none" stroke="#FFFFFF" strokeOpacity="0.09" strokeWidth="4" />
      <path d="M138 182 H358" stroke="#FFFFFF" strokeWidth="46" strokeLinecap="round" fill="none" />
      <path
        d="M138 292 H238 L286 340 L376 250"
        stroke={`url(#${id}-proof)`}
        strokeWidth="46"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <a href={href} className="flex shrink-0 items-center gap-2.5" aria-label="SaldoProof">
      <LogoMark className="h-8 w-8 drop-shadow-[0_1px_1px_rgb(15_23_42/0.15)]" />
      <span className="text-[17px] font-semibold tracking-[-0.02em] text-ink">
        Saldo<span className="text-muted font-medium">Proof</span>
      </span>
    </a>
  );
}
