import type { MetadataRoute } from "next";
import { clientEnv } from "@/lib/env/env";

// Required by the static export (next.config.ts).
export const dynamic = "force-static";

// Lists pages by hand: the nav (src/lib/router/routes.ts) also links to sections of the
// home page, which don't belong in a sitemap.
const paths = ["", "/services", "/about", "/contact", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return paths.map((path) => ({
    url: `${clientEnv.siteUrl}${path}`,
    lastModified,
  }));
}
