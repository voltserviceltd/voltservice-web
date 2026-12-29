import type { MetadataRoute } from "next";
import { clientEnv } from "@/lib/env/env";

// Required by the static export (next.config.ts).
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${clientEnv.siteUrl}/sitemap.xml`,
  };
}
