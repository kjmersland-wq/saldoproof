import { ArrowRight, ChevronDown, ChevronRight, ShieldCheck } from "lucide-react";
import { PageAlternates } from "@/components/i18n/PageAlternates";
import { JsonLd } from "@/components/seo/JsonLd";
import { Footer } from "@/components/site/Footer";
import { TopBar } from "@/components/site/TopBar";
import { counterparts, type FaqItem, type Guide, getGuides, guidePath } from "@/content/guides";
import { getDictionary } from "@/dictionaries";
import { LOCALES, type Locale, localePath } from "@/lib/i18n";
import { breadcrumbs, faqPage, graph, organization, webPage } from "@/lib/schema";
import { pageUrl } from "@/lib/seo";

function base(locale: Locale) {
  const home = localePath(locale);
  return home === "/" ? "" : home;
}

/** Where the language switcher goes from page `key`: the same page, else that locale's guide hub. */
function switchPaths(key: string) {
  const slugs = counterparts(key);
  return Object.fromEntries(
    LOCALES.map((l) => [l, `${base(l)}/${slugs[l] ?? getGuides(l).ui.hub.slug}`]),
  ) as Record<Locale, string>;
}

function Shell({ locale, pageKey, children }: { locale: Locale; pageKey: string; children: React.ReactNode }) {
  return (
    <PageAlternates paths={switchPaths(pageKey)}>
      <div id="top" className="flex min-h-full flex-col">
        <TopBar locale={locale} dict={getDictionary(locale)} />
        <main className="flex-1">{children}</main>
        <Footer locale={locale} />
      </div>
    </PageAlternates>
  );
}

function Crumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[12.5px] text-muted">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, i) => (
          <li key={item.name} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="h-3 w-3 text-subtle" aria-hidden />}
            {item.href ? (
              <a href={item.href} className="transition-colors hover:text-ink">
                {item.name}
              </a>
            ) : (
              <span aria-current="page" className="text-ink-soft">
                {item.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

function GuideCards({ locale, guides }: { locale: Locale; guides: Guide[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {guides.map((g) => (
        <li key={g.slug}>
          <a
            href={`${base(locale)}/${g.slug}`}
            className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 shadow-card transition-colors hover:border-ink"
          >
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted">{g.eyebrow}</span>
            <span className="mt-2 text-[15.5px] font-semibold leading-snug tracking-[-0.01em] text-ink">{g.name}</span>
            <span className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-muted">{g.description}</span>
            <ArrowRight className="mt-4 h-4 w-4 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-ink" aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}

function faqHref(locale: Locale, to: NonNullable<FaqItem["link"]>["to"]) {
  if (to === "contact") return `${base(locale)}/contact`;
  if (to === "privacy") return `${base(locale)}/legal/privacy`;
  return guidePath(locale, to);
}

export function Faq({ locale, title, items, id = "faq" }: { locale: Locale; title: string; items: FaqItem[]; id?: string }) {
  return (
    <section id={id} className="scroll-mt-20">
      <h2 className="text-[24px] font-semibold tracking-[-0.02em] text-ink">{title}</h2>
      <div className="mt-6 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
        {items.map(({ q, a, link }) => (
          <details key={q} className="group px-6 py-1">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[15px] font-medium text-ink [&::-webkit-details-marker]:hidden">
              <h3>{q}</h3>
              <ChevronDown className="h-4 w-4 shrink-0 text-muted transition-transform group-open:rotate-180" aria-hidden />
            </summary>
            <div className="space-y-2 pb-5 text-[14.5px] leading-relaxed text-ink-soft">
              <p>{a}</p>
              {link && (
                <p>
                  <a href={faqHref(locale, link.to)} className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink">
                    {link.label}
                  </a>
                </p>
              )}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

function Cta({ locale }: { locale: Locale }) {
  const { labels } = getGuides(locale).ui;
  const home = localePath(locale);
  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
      <a
        href={`${home}#verify`}
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy px-5 py-3 text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-navy-hover"
      >
        {labels.cta}
        <ArrowRight className="h-4 w-4" aria-hidden />
      </a>
      <a
        href={`${home}#verification`}
        className="inline-flex items-center justify-center rounded-lg border border-line bg-surface px-5 py-3 text-[14px] font-medium text-ink-soft transition-colors hover:border-ink hover:text-ink"
      >
        {labels.ctaSecondary}
      </a>
    </div>
  );
}

export function GuidePage({ locale, guide }: { locale: Locale; guide: Guide }) {
  const { ui, guides } = getGuides(locale);
  const { labels } = ui;
  const url = pageUrl(locale, `/${guide.slug}`);
  const hubUrl = pageUrl(locale, `/${ui.hub.slug}`);
  const related = guides.filter((g) => g.slug !== guide.slug).slice(0, 6);
  const hero = getDictionary(locale).hero;

  const data = graph(
    organization(),
    webPage(locale, url, guide.title, guide.description),
    breadcrumbs([
      { name: labels.home, url: pageUrl(locale) },
      { name: ui.hub.name, url: hubUrl },
      { name: guide.name, url },
    ]),
    faqPage(url, guide.faq),
  );

  return (
    <Shell locale={locale} pageKey={guide.key}>
      <JsonLd data={data} />
      <div className="hairline-grid border-b border-line">
        <div className="mx-auto max-w-4xl px-5 pb-14 pt-10 sm:px-8 sm:pb-16 sm:pt-12">
          <Crumbs
            items={[
              { name: labels.home, href: localePath(locale) },
              { name: ui.hub.name, href: `${base(locale)}/${ui.hub.slug}` },
              { name: guide.name },
            ]}
          />
          <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">{guide.eyebrow}</p>
          <h1 className="mt-3 text-[34px] font-semibold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[46px]">{guide.h1}</h1>
          <p className="mt-6 max-w-3xl text-[17px] leading-relaxed text-muted">{guide.lead}</p>
          <Cta locale={locale} />
          <p className="mt-4 text-[12.5px] text-muted">{labels.ctaNote}</p>
        </div>
      </div>

      <article className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="space-y-12">
          {guide.sections.map((s) => (
            <section key={s.h}>
              <h2 className="text-[24px] font-semibold tracking-[-0.02em] text-ink">{s.h}</h2>
              <div className="mt-4 space-y-4 text-[15.5px] leading-relaxed text-ink-soft">
                {s.p.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {s.list && (
                  <ul className="space-y-2.5">
                    {s.list.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-proof" aria-hidden />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}

          <aside className="rounded-2xl border border-proof-line bg-proof-soft p-6 sm:p-7">
            <p className="flex items-center gap-2 text-[13px] font-semibold text-proof-ink">
              <ShieldCheck className="h-4 w-4" aria-hidden />
              {labels.proofTitle}
            </p>
            <p className="mt-2 text-[14.5px] leading-relaxed text-proof-ink">{labels.proofBody}</p>
            <p className="num mt-4 text-[13px] text-proof-ink">
              {hero.opening} + Σ {hero.credits} − Σ {hero.debits} = {hero.closing}
            </p>
          </aside>

          {guide.steps && (
            <section>
              <h2 className="text-[24px] font-semibold tracking-[-0.02em] text-ink">{guide.steps.h}</h2>
              <ol className="mt-6 grid gap-3">
                {guide.steps.items.map((item, i) => (
                  <li key={item} className="flex gap-4 rounded-xl border border-line bg-surface p-4 shadow-card">
                    <span className="num flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-navy text-[12px] font-semibold text-white">
                      {i + 1}
                    </span>
                    <span className="pt-0.5 text-[15px] leading-relaxed text-ink-soft">{item}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          <Faq locale={locale} title={labels.faqTitle} items={guide.faq} />

          <section className="rounded-2xl bg-navy p-8 text-white sm:p-10">
            <h2 className="text-[24px] font-semibold tracking-[-0.02em]">{labels.bottomTitle}</h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-white/75">{labels.bottomBody}</p>
            <a
              href={`${localePath(locale)}#verify`}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-[14px] font-semibold text-ink transition-colors hover:bg-white/90"
            >
              {labels.cta}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          </section>
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-line bg-surface">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
            <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-ink">{labels.related}</h2>
            <div className="mt-8">
              <GuideCards locale={locale} guides={related} />
            </div>
          </div>
        </section>
      )}
    </Shell>
  );
}

export function GuideHub({ locale }: { locale: Locale }) {
  const { ui, guides } = getGuides(locale);
  const url = pageUrl(locale, `/${ui.hub.slug}`);
  const data = graph(
    organization(),
    webPage(locale, url, ui.hub.title, ui.hub.description),
    breadcrumbs([
      { name: ui.labels.home, url: pageUrl(locale) },
      { name: ui.hub.name, url },
    ]),
  );
  return (
    <Shell locale={locale} pageKey="hub">
      <JsonLd data={data} />
      <div className="hairline-grid border-b border-line">
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-10 sm:px-8 sm:pb-16 sm:pt-12">
          <Crumbs items={[{ name: ui.labels.home, href: localePath(locale) }, { name: ui.hub.name }]} />
          <h1 className="mt-8 max-w-3xl text-[34px] font-semibold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[46px]">{ui.hub.h1}</h1>
          <p className="mt-6 max-w-3xl text-[17px] leading-relaxed text-muted">{ui.hub.lead}</p>
          <Cta locale={locale} />
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        <GuideCards locale={locale} guides={guides} />
        <div className="mx-auto mt-16 max-w-4xl">
          <Faq locale={locale} title={ui.homeFaq.title} items={ui.homeFaq.items} />
        </div>
      </div>
    </Shell>
  );
}

/** Home page block: FAQ plus links to every guide in the locale. */
export function HomeGuides({ locale }: { locale: Locale }) {
  const { ui, guides } = getGuides(locale);
  return (
    <section className="border-t border-line bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-4xl">
          <Faq locale={locale} title={ui.homeFaq.title} items={ui.homeFaq.items} />
        </div>
        <div className="mt-20 flex items-end justify-between gap-4">
          <h2 className="text-[24px] font-semibold tracking-[-0.02em] text-ink">{ui.labels.guides}</h2>
          <a href={`${base(locale)}/${ui.hub.slug}`} className="text-[13.5px] font-medium text-muted transition-colors hover:text-ink">
            {ui.hub.name} →
          </a>
        </div>
        <div className="mt-8">
          <GuideCards locale={locale} guides={guides} />
        </div>
      </div>
    </section>
  );
}
