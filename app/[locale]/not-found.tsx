"use client";

import Link from "next/link";
import { useI18n } from "@/components/i18n/I18nProvider";
import { localePath } from "@/lib/i18n";

export default function NotFound() {
  const { locale, dict } = useI18n();
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-5 py-32 text-center">
      <p className="num text-[13px] text-muted">404</p>
      <h1 className="mt-3 text-[28px] font-semibold tracking-tight text-ink">{dict.notFound.title}</h1>
      <p className="mt-2 text-[14.5px] text-muted">{dict.notFound.body}</p>
      <Link
        href={localePath(locale)}
        className="mt-8 rounded-lg bg-ink px-4 py-2.5 text-[13.5px] font-medium text-white hover:bg-ink/90"
      >
        {dict.notFound.back}
      </Link>
    </main>
  );
}
