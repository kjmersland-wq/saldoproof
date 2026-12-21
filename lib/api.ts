import type { SampleCode } from "./i18n";
import { getLicenseKey } from "./license";
import type { VerifyError, VerifyResult } from "./types";

export const SAMPLES: { code: SampleCode; currency: string; bank: string }[] = [
  { code: "nok", currency: "NOK", bank: "Fjordvik Sparebank" },
  { code: "sek", currency: "SEK", bank: "Kattegatt Bank AB" },
  { code: "dkk", currency: "DKK", bank: "Øresund Sparekasse" },
  { code: "eur", currency: "EUR", bank: "Rheinland Privatbank AG" },
  { code: "pln", currency: "PLN", bank: "Bank Wiślany S.A." },
];

/** Same fictional account, three consecutive months: the October sample continues into November and December. */
export const CHAIN_SAMPLES = {
  full: ["nok", "nok-2026-11", "nok-2026-12"],
  gap: ["nok", "nok-2026-12"],
} as const satisfies Record<string, readonly SampleSource[]>;
export type ChainSampleKind = keyof typeof CHAIN_SAMPLES;

export type SampleSource = SampleCode | "nok-tampered" | "nok-2026-11" | "nok-2026-12";

/** Upper bound for one chain run: two years of monthly statements. */
export const MAX_CHAIN_FILES = 24;

export class VerifyFailure extends Error {
  constructor(
    public code: string,
    message: string,
  ) {
    super(message);
  }
}

export const MAX_UPLOAD_BYTES = 4_400_000;

export async function verifyPdf(file: Blob, filename = "statement.pdf"): Promise<VerifyResult> {
  const body = new FormData();
  body.append("file", file, filename);
  const headers: Record<string, string> = {};
  const license = getLicenseKey();
  if (license) headers["X-SaldoProof-License"] = license;

  let res: Response;
  try {
    res = await fetch("/api/verify", { method: "POST", body, headers, cache: "no-store" });
  } catch {
    throw new VerifyFailure("NETWORK", "Could not reach the verification engine.");
  }
  const type = res.headers.get("content-type") ?? "";
  if (!type.includes("application/json")) {
    throw new VerifyFailure("ENGINE_OFFLINE", `Verification engine unavailable (HTTP ${res.status}).`);
  }
  const data = (await res.json()) as VerifyResult | VerifyError;
  if (!res.ok || data.status === "error") {
    const err = (data as VerifyError).error;
    throw new VerifyFailure(err?.code ?? `HTTP_${res.status}`, err?.message ?? "Verification failed.");
  }
  return data as VerifyResult;
}

/**
 * Run a built-in sample through the real engine. If the Python function is not
 * reachable (e.g. `next dev` without `npm run dev:api`), fall back to the
 * engine's precomputed output for the same PDF so the demo always works.
 */
export async function verifySample(code: SampleSource): Promise<VerifyResult> {
  const pdf = await fetch(`/samples/statement-${code}.pdf`).then((r) => r.blob());
  try {
    return await verifyPdf(pdf, `statement-${code}.pdf`);
  } catch (e) {
    if (e instanceof VerifyFailure && (e.code === "ENGINE_OFFLINE" || e.code === "NETWORK")) {
      const res = await fetch(`/samples/statement-${code}.result.json`);
      return (await res.json()) as VerifyResult;
    }
    throw e;
  }
}
