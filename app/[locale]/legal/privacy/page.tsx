import { LegalPage, legalMetadata } from "@/components/legal/LegalPage";

export function generateMetadata({ params }: PageProps<"/[locale]/legal/privacy">) {
  return legalMetadata(params, "privacy");
}

export default function Page({ params }: PageProps<"/[locale]/legal/privacy">) {
  return <LegalPage params={params} doc="privacy" />;
}
