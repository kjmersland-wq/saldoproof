export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  // Geometric mark: a ledger block split by the balance equation's "=".
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect x="1" y="1" width="30" height="30" rx="7" fill="#0F172A" />
      <rect x="8" y="11" width="16" height="2.6" rx="1.3" fill="#FFFFFF" />
      <rect x="8" y="18.4" width="16" height="2.6" rx="1.3" fill="#FFFFFF" />
      <rect x="1" y="1" width="30" height="30" rx="7" fill="none" stroke="#FFFFFF" strokeOpacity="0.08" />
    </svg>
  );
}

export function Logo() {
  return (
    <a href="#top" className="flex items-center gap-2.5" aria-label="SaldoProof home">
      <LogoMark />
      <span className="text-[17px] font-semibold tracking-[-0.02em] text-ink">
        Saldo<span className="text-muted font-medium">Proof</span>
      </span>
    </a>
  );
}
