import { getLicense } from "./checkout";
import type { VerifyError, VerifyResult } from "./types";

export const SAMPLES = [
  { code: "nok", currency: "NOK", label: "Norway", bank: "Fjordvik Sparebank" },
  { code: "sek", currency: "SEK", label: "Sweden", bank: "Kattegatt Bank AB" },
  { code: "eur", currency: "EUR", label: "Germany", bank: "Rheinland Privatbank AG" },
  { code: "pln", currency: "PLN", label: "Poland", bank: "Bank Wiślany S.A." },
] as const;

export type SampleCode = (typeof SAMPLES)[number]["code"] | "nok-tampered";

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
  const license = getLicense();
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
export async function verifySample(code: SampleCode): Promise<VerifyResult> {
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
