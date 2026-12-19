"use client";

/**
 * Licence state in the browser. The key is kept in localStorage so it survives
 * reloads; the server re-validates it against Polar on every /api/verify call,
 * so tampering with this value unlocks nothing.
 */

import { useSyncExternalStore } from "react";
import { track } from "./analytics";

export type Plan = "pro" | "firm";

export interface StoredLicense {
  key: string;
  plan: Plan;
  mode: "polar" | "static" | "mock";
  displayKey: string;
  activatedAt: string;
}

export type ActivationReason = "NOT_FOUND" | "INVALID_FORMAT" | "NOT_CONFIGURED" | "UPSTREAM_ERROR";

const STORAGE_KEY = "saldoproof.license.v1";
const EVENT = "saldoproof:license";

let cachedRaw: string | null | undefined;
let cachedValue: StoredLicense | null = null;

function read(): StoredLicense | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (raw === cachedRaw) return cachedValue;
  cachedRaw = raw;
  try {
    cachedValue = raw ? (JSON.parse(raw) as StoredLicense) : null;
  } catch {
    cachedValue = null;
  }
  return cachedValue;
}

function subscribe(cb: () => void): () => void {
  const onStorage = (e: StorageEvent) => e.key === STORAGE_KEY && cb();
  window.addEventListener("storage", onStorage);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(EVENT, cb);
  };
}

export function useLicense(): StoredLicense | null {
  return useSyncExternalStore(subscribe, read, () => null);
}

export function getLicenseKey(): string | null {
  return read()?.key ?? null;
}

export function clearLicense(): void {
  window.localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event(EVENT));
}

function store(license: StoredLicense): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(license));
  window.dispatchEvent(new Event(EVENT));
}

export type ActivationResult = { ok: true; license: StoredLicense } | { ok: false; reason: ActivationReason };

/** Validate with /api/activate-license (which asks Polar) and persist on success. */
export async function activateLicense(rawKey: string): Promise<ActivationResult> {
  const key = rawKey.trim();
  if (!key || /\s/.test(key) || key.length > 200) return { ok: false, reason: "INVALID_FORMAT" };
  let data: { valid?: boolean; plan?: Plan; mode?: StoredLicense["mode"]; display_key?: string; reason?: ActivationReason };
  try {
    const res = await fetch("/api/activate-license", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key }),
      cache: "no-store",
    });
    if (!(res.headers.get("content-type") ?? "").includes("application/json")) return { ok: false, reason: "UPSTREAM_ERROR" };
    data = await res.json();
  } catch {
    return { ok: false, reason: "UPSTREAM_ERROR" };
  }
  if (!data.valid) return { ok: false, reason: data.reason ?? "NOT_FOUND" };
  const license: StoredLicense = {
    key,
    plan: data.plan === "firm" ? "firm" : "pro",
    mode: data.mode ?? "polar",
    displayKey: data.display_key ?? `****-${key.slice(-6)}`,
    activatedAt: new Date().toISOString(),
  };
  store(license);
  track("license_activated", { plan: license.plan, mode: license.mode });
  return { ok: true, license };
}
