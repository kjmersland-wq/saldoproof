import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getDictionary } from "@/dictionaries";
import { DEFAULT_LOCALE, isLocale, LOCALE_META, type Locale, type SampleCode } from "./i18n";
import { money } from "./format";

/** 1.91:1 — the size Facebook, LinkedIn, X, WhatsApp, Slack and Telegram all render without cropping. */
export const OG_SIZE = { width: 1200, height: 630 };

/** Totals of the bundled sample statements (see public/samples/*.result.json). */
const SAMPLE_TOTALS: Record<SampleCode, { opening: string; credits: string; debits: string; closing: string; rows: number }> = {
  nok: { opening: "284512.40", credits: "1228047.96", debits: "469942.45", closing: "1042617.91", rows: 62 },
  sek: { opening: "412906.15", credits: "135253.77", debits: "396251.62", closing: "151908.30", rows: 38 },
  dkk: { opening: "173640.25", credits: "338899.04", debits: "369074.44", closing: "143464.85", rows: 35 },
  eur: { opening: "96318.52", credits: "142903.29", debits: "124083.14", closing: "115138.67", rows: 41 },
  pln: { opening: "58204.90", credits: "282139.74", debits: "116356.08", closing: "223988.56", rows: 36 },
};

const C = {
  canvas: "#FAFAFA",
  surface: "#FFFFFF",
  line: "#E5E7EB",
  ink: "#0F172A",
  inkSoft: "#334155",
  muted: "#64748B",
  subtle: "#94A3B8",
  proof: "#059669",
  proofSoft: "#ECFDF5",
  proofLine: "#A7F3D0",
};

let assets: Promise<{ fonts: { name: string; data: Buffer; weight: 500 | 600 | 700 }[]; logo: string }> | null = null;

function loadAssets() {
  assets ??= (async () => {
    const dir = join(process.cwd(), "assets", "fonts");
    const [medium, semibold, bold, mono, svg] = await Promise.all([
      readFile(join(dir, "Inter-Medium.ttf")),
      readFile(join(dir, "Inter-SemiBold.ttf")),
      readFile(join(dir, "Inter-Bold.ttf")),
      readFile(join(dir, "JetBrainsMono-Medium.ttf")),
      readFile(join(process.cwd(), "app", "icon.svg")),
    ]);
    return {
      fonts: [
        { name: "Inter", data: medium, weight: 500 },
        { name: "Inter", data: semibold, weight: 600 },
        { name: "Inter", data: bold, weight: 700 },
        { name: "Mono", data: mono, weight: 500 },
      ],
      logo: `data:image/svg+xml;base64,${svg.toString("base64")}`,
    };
  })();
  return assets;
}

export function ogLocale(value: string): Locale {
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

export function ogAlt(locale: Locale): string {
  return getDictionary(locale).og.alt;
}

const amount = (v: string, cur: string) => money(v, cur).replace(/\u2009/g, " ");

function Row({ sign, label, value, strong }: { sign: string; label: string; value: string; strong?: boolean }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, padding: "11px 0" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 1, fontSize: 18, color: strong ? C.ink : C.muted, fontWeight: strong ? 600 : 500 }}>
        <span style={{ fontFamily: "Mono", width: 16, color: C.subtle }}>{sign}</span>
        <span>{label}</span>
      </div>
      <span style={{ fontFamily: "Mono", fontSize: 20, color: C.ink, fontWeight: 500, whiteSpace: "nowrap", flexShrink: 0 }}>{value}</span>
    </div>
  );
}

export async function renderOgImage(locale: Locale): Promise<ImageResponse> {
  const { fonts, logo } = await loadAssets();
  const dict = getDictionary(locale);
  const meta = LOCALE_META[locale];
  const cur = meta.sample.toUpperCase();
  const s = SAMPLE_TOTALS[meta.sample];
  const longest = Math.max(dict.hero.titleLine1.length, dict.hero.titleLine2.length);
  // Fit the longer headline line on one row of the 600px column (Inter Bold ≈ 0.5em per glyph).
  const headline = Math.round(Math.min(64, Math.max(44, 600 / (0.53 * longest))));
  const host = `saldoproof.com${locale === DEFAULT_LOCALE ? "" : `/${locale}`}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          fontFamily: "Inter",
          background: C.canvas,
          backgroundImage: `linear-gradient(${C.line}66 1px, transparent 1px), linear-gradient(90deg, ${C.line}66 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
          padding: "64px 72px",
          position: "relative",
        }}
      >
        {/* Emerald hairline across the top: the only accent colour, as in the product. */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 6, background: C.proof, display: "flex" }} />

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 600 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo} width={56} height={56} alt="" />
            <div style={{ display: "flex", fontSize: 34, fontWeight: 600, letterSpacing: -0.5 }}>
              <span style={{ color: C.ink }}>Saldo</span>
              <span style={{ color: C.muted }}>Proof</span>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: headline,
                fontWeight: 700,
                lineHeight: 1.06,
                letterSpacing: -headline * 0.035,
              }}
            >
              <span style={{ color: C.ink }}>{dict.hero.titleLine1}</span>
              <span style={{ color: C.inkSoft }}>{dict.hero.titleLine2}</span>
            </div>
            <div style={{ display: "flex", marginTop: 24, fontSize: 24, color: C.muted, fontWeight: 500, lineHeight: 1.35 }}>
              {dict.og.tagline}
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 17, color: C.muted, width: 600, overflow: "hidden", fontWeight: 500 }}>
            <span style={{ fontFamily: "Mono", color: C.ink, whiteSpace: "nowrap", flexShrink: 0 }}>{host}</span>
            <span style={{ color: C.subtle, flexShrink: 0 }}>·</span>
            <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{dict.og.zero}</span>
          </div>
        </div>

        <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "flex-end" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              width: 420,
              background: C.surface,
              border: `1px solid ${C.line}`,
              borderRadius: 22,
              boxShadow: "0 1px 2px rgba(15,23,42,0.04), 0 24px 48px -16px rgba(15,23,42,0.18)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "18px 24px",
                background: C.proofSoft,
                borderBottom: `1px solid ${C.proofLine}`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 30,
                  height: 30,
                  borderRadius: 15,
                  background: C.proof,
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5 10 17.5 19.5 7" />
                </svg>
              </div>
              <span style={{ fontFamily: "Mono", fontSize: 15, color: C.proof, letterSpacing: 1.6, textTransform: "uppercase" }}>
                {dict.og.badge}
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", padding: "10px 24px 6px" }}>
              <Row sign=" " label={dict.proof.opening} value={amount(s.opening, cur)} />
              <Row sign="+" label={dict.proof.credits} value={amount(s.credits, cur)} />
              <Row sign="−" label={dict.proof.debits} value={amount(s.debits, cur)} />
              <div style={{ display: "flex", width: "100%", height: 1, background: C.line, margin: "6px 0" }} />
              <Row sign="=" label={dict.proof.calculated} value={amount(s.closing, cur)} strong />
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                margin: "6px 24px 22px",
                padding: "14px 18px",
                borderRadius: 14,
                background: C.canvas,
                border: `1px solid ${C.line}`,
              }}
            >
              <span style={{ fontSize: 18, color: C.muted, fontWeight: 500 }}>
                {`Δ ${dict.proof.discrepancy}`}
              </span>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                <span style={{ fontFamily: "Mono", fontSize: 26, color: C.proof }}>{amount("0", cur)}</span>
                <span style={{ fontFamily: "Mono", fontSize: 15, color: C.subtle }}>{`${cur} · ${s.rows}/${s.rows}`}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts },
  );
}

