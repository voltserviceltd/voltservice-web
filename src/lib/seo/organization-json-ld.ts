import { homeContent } from "@/lib/content/service/home-content";
import { clientEnv } from "@/lib/env/env";

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "VoltService Ltd",
    url: clientEnv.siteUrl,
    description: homeContent.seo.description,
  };
}
