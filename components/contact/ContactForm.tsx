"use client";

import { ArrowRight, CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { type FormEvent, useState } from "react";
import { useI18n } from "@/components/i18n/I18nProvider";
import { track } from "@/lib/analytics";
import { localePath, t } from "@/lib/i18n";
import { OPERATOR, WEB3FORMS_ACCESS_KEY, WEB3FORMS_ENDPOINT } from "@/lib/legal";

type State = { kind: "idle" } | { kind: "sending" } | { kind: "sent"; email: string } | { kind: "error" };

const FIELD =
  "w-full rounded-lg border border-line bg-surface px-3.5 py-2.5 text-[14.5px] text-ink shadow-sm outline-none transition-colors placeholder:text-subtle focus:border-ink focus:ring-2 focus:ring-ink/10 disabled:opacity-60";
const LABEL = "mb-1.5 block text-[13px] font-medium text-ink";

export function ContactForm() {
  const { locale, dict } = useI18n();
  const c = dict.contact;
  const [state, setState] = useState<State>({ kind: "idle" });
  const busy = state.kind === "sending";
  const base = localePath(locale) === "/" ? "" : localePath(locale);
  const [errorBefore, errorAfter = ""] = c.error.split("{contact}");
  const [seeBefore, seeAfter = ""] = c.seePrivacy.split("{link}");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    // Honeypot: people never see this box, bots tick it. Pretend success and send nothing.
    if (data.get("botcheck")) {
      setState({ kind: "sent", email });
      return;
    }

    setState({ kind: "sending" });
    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `SaldoProof · ${locale.toUpperCase()} · ${name}`,
          from_name: "SaldoProof contact form",
          name,
          email,
          message,
          language: locale,
          botcheck: false,
        }),
      });
      const json = (await res.json().catch(() => null)) as { success?: boolean } | null;
      if (!res.ok || !json?.success) throw new Error("rejected");
      form.reset();
      setState({ kind: "sent", email });
      track("contact_sent", { locale });
    } catch {
      setState({ kind: "error" });
    }
  }

  if (state.kind === "sent") {
    return (
      <div role="status" className="rounded-xl border border-proof-line bg-proof-soft p-6">
        <div className="flex items-start gap-3">
          <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-proof" strokeWidth={2.25} />
          <p className="text-[14.5px] leading-relaxed text-proof-ink">{t(c.success, { email: state.email })}</p>
        </div>
        <button
          type="button"
          onClick={() => setState({ kind: "idle" })}
          className="mt-4 text-[13px] font-medium text-proof-ink underline decoration-proof-line underline-offset-4 hover:decoration-proof"
        >
          {c.another}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={LABEL}>
            {c.name}
          </label>
          <input id="contact-name" name="name" type="text" autoComplete="name" required maxLength={120} disabled={busy} className={FIELD} />
        </div>
        <div>
          <label htmlFor="contact-email" className={LABEL}>
            {c.email}
          </label>
          <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={200} disabled={busy} className={FIELD} />
        </div>
      </div>
      <div>
        <label htmlFor="contact-message" className={LABEL}>
          {c.message}
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={6}
          maxLength={5000}
          placeholder={c.messagePlaceholder}
          disabled={busy}
          className={`${FIELD} resize-y`}
        />
      </div>
      {/* Honeypot for bots (Web3Forms "botcheck"); hidden from people and assistive tech. */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      {state.kind === "error" && (
        <div role="alert" className="flex items-start gap-2.5 rounded-lg border border-crimson/30 bg-crimson/5 px-3.5 py-3 text-[13.5px] text-crimson">
          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2.25} />
          <p>
            {errorBefore}
            <a href={`mailto:${OPERATOR.email}`} className="font-medium underline underline-offset-2">
              {OPERATOR.email}
            </a>
            {errorAfter}
          </p>
        </div>
      )}

      <div className="flex flex-col-reverse gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[12.5px] leading-relaxed text-muted">
          {c.note} {seeBefore}
          <a href={`${base}/legal/privacy`} className="underline decoration-line underline-offset-4 hover:text-ink hover:decoration-ink">
            {c.privacyLink}
          </a>
          {seeAfter}
        </p>
        <button
          type="submit"
          disabled={busy}
          data-mmp-click="Contact submit"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-navy px-5 py-2.5 text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-navy-hover disabled:opacity-70"
        >
          {busy ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
          {busy ? c.sending : c.send}
          {!busy && <ArrowRight className="h-4 w-4" />}
        </button>
      </div>
    </form>
  );
}
