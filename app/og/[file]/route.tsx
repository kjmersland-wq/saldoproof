import { notFound } from "next/navigation";
import { isLocale, LOCALES } from "@/lib/i18n";
import { renderOgImage } from "@/lib/og";

// Social preview cards, one per language: /og/en.png, /og/no.png, …
// Prerendered at build time; referenced from each page's og:image and twitter:image.
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ file: `${locale}.png` }));
}

export async function GET(_req: Request, { params }: RouteContext<"/og/[file]">) {
  const { file } = await params;
  const locale = file.replace(/\.png$/, "");
  if (!file.endsWith(".png") || !isLocale(locale)) notFound();
  const res = await renderOgImage(locale);
  res.headers.set("Cache-Control", "public, max-age=86400, s-maxage=31536000, immutable");
  return res;
}
