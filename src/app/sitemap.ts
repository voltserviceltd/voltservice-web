import type { MetadataRoute } from "next";
import { clientEnv } from "@/lib/env/env";

// Required by the static export (next.config.ts).
export const dynamic = "force-static";

// Deliberately lists only routes that actually exist. The nav (src/lib/router/routes.ts)
// includes pages not yet built (Phase 1) — add each one here as it ships,
// don't derive this from the nav wholesale, or Google gets a sitemap full of 404s.
const paths = ["", "/services", "/work", "/about", "/contact", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return paths.map((path) => ({
    url: `${clientEnv.siteUrl}${path}`,
    lastModified,
  }));
}
