"use client";

/**
 * In-memory hand-off of the current verification across client-side language
 * switches. Lives only in this tab's JS heap: nothing is written to storage,
 * and a reload clears it — consistent with zero retention.
 */

import type { SampleCode } from "./i18n";
import type { VerifyResult } from "./types";

export type Source = { kind: "file"; file: File } | { kind: "sample"; code: SampleCode | "nok-tampered" };

export interface SessionState {
  result: VerifyResult | null;
  source: Source | null;
}

export const session: SessionState = { result: null, source: null };
