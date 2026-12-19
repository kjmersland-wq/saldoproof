import { LogoMark } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 text-[12.5px] text-muted sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2.5">
          <LogoMark className="h-5 w-5" />
          <span className="font-medium text-ink">SaldoProof</span>
          <span className="text-subtle">·</span>
          <span>Deterministic bank statement verification</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <span>PDFs processed in memory, never stored</span>
          <span className="num">NOK · SEK · DKK · EUR · PLN</span>
          <span>saldoproof.com</span>
        </div>
      </div>
    </footer>
  );
}
