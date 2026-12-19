import { LegalPage, legalMetadata } from "@/components/legal/LegalPage";

export function generateMetadata({ params }: PageProps<"/[locale]/legal/cookies">) {
  return legalMetadata(params, "cookies");
}

export default function Page({ params }: PageProps<"/[locale]/legal/cookies">) {
  return <LegalPage params={params} doc="cookies" />;
}
