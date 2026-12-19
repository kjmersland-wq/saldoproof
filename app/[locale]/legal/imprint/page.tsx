import { LegalPage, legalMetadata } from "@/components/legal/LegalPage";

export function generateMetadata({ params }: PageProps<"/[locale]/legal/imprint">) {
  return legalMetadata(params, "imprint");
}

export default function Page({ params }: PageProps<"/[locale]/legal/imprint">) {
  return <LegalPage params={params} doc="imprint" />;
}
