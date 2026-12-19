"use client";

import { Check, Link2, Mail, Share2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useI18n } from "@/components/i18n/I18nProvider";
import { localeUrl, t } from "@/lib/i18n";
import { BRAND_PATHS } from "./brand";

type Network = keyof typeof BRAND_PATHS;

const NETWORKS: { id: Network; name: string; hover: string; href: (url: string, text: string) => string }[] = [
  {
    id: "facebook",
    name: "Facebook",
    hover: "hover:border-[#0866FF] hover:bg-[#0866FF]",
    href: (u) => `https://www.facebook.com/sharer/sharer.php?u=${u}`,
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    hover: "hover:border-[#0A66C2] hover:bg-[#0A66C2]",
    href: (u) => `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
  },
  {
    id: "x",
    name: "X",
    hover: "hover:border-black hover:bg-black",
    href: (u, s) => `https://x.com/intent/post?url=${u}&text=${s}`,
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    hover: "hover:border-[#25D366] hover:bg-[#25D366]",
    href: (u, s) => `https://wa.me/?text=${s}%20${u}`,
  },
  {
    id: "telegram",
    name: "Telegram",
    hover: "hover:border-[#26A5E4] hover:bg-[#26A5E4]",
    href: (u, s) => `https://t.me/share/url?url=${u}&text=${s}`,
  },
];

// 40×40 px hit area, 18 px glyph: the same size for every network.
const BUTTON =
  "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink-soft transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

export function ShareBar({ className = "" }: { className?: string }) {
  const { locale, dict } = useI18n();
  const s = dict.share;
  const url = localeUrl(locale);
  const u = encodeURIComponent(url);
  const text = encodeURIComponent(s.text);
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);

  useEffect(() => {
    // navigator.share only exists in the browser (mostly mobile), so it is checked after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCanShare(typeof navigator !== "undefined" && typeof navigator.share === "function");
  }, []);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(id);
  }, [copied]);

  return (
    <div className={`flex flex-col gap-2.5 ${className}`}>
      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-subtle">{s.title}</span>
      <ul className="flex flex-wrap items-center gap-2">
        {NETWORKS.map((n) => (
          <li key={n.id}>
            <a
              href={n.href(u, text)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t(s.on, { network: n.name })}
              title={t(s.on, { network: n.name })}
              className={`${BUTTON} ${n.hover}`}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                <path d={BRAND_PATHS[n.id]} />
              </svg>
            </a>
          </li>
        ))}
        <li>
          <a
            href={`mailto:?subject=${encodeURIComponent("SaldoProof")}&body=${text}%0A%0A${u}`}
            aria-label={s.email}
            title={s.email}
            className={`${BUTTON} hover:border-ink hover:bg-ink`}
          >
            <Mail className="h-[18px] w-[18px]" strokeWidth={2} />
          </a>
        </li>
        <li>
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(url);
                setCopied(true);
              } catch {
                /* clipboard blocked: nothing to do */
              }
            }}
            aria-label={copied ? s.copied : s.copy}
            title={copied ? s.copied : s.copy}
            className={`${BUTTON} ${copied ? "border-proof bg-proof text-white" : "hover:border-ink hover:bg-ink"}`}
          >
            {copied ? <Check className="h-[18px] w-[18px]" strokeWidth={2.5} /> : <Link2 className="h-[18px] w-[18px]" strokeWidth={2} />}
          </button>
        </li>
        {canShare && (
          <li>
            <button
              type="button"
              onClick={() => navigator.share({ title: "SaldoProof", text: s.text, url }).catch(() => {})}
              aria-label={s.more}
              title={s.more}
              className={`${BUTTON} hover:border-ink hover:bg-ink`}
            >
              <Share2 className="h-[18px] w-[18px]" strokeWidth={2} />
            </button>
          </li>
        )}
      </ul>
      <span className="sr-only" aria-live="polite">
        {copied ? s.copied : ""}
      </span>
    </div>
  );
}
