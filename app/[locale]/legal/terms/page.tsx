import { LegalPage, legalMetadata } from "@/components/legal/LegalPage";

export function generateMetadata({ params }: PageProps<"/[locale]/legal/terms">) {
  return legalMetadata(params, "terms");
}

export default function Page({ params }: PageProps<"/[locale]/legal/terms">) {
  return <LegalPage params={params} doc="terms" />;
}
