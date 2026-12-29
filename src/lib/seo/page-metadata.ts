import type { Metadata } from "next";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
};

/** The layout's title template adds the same ending to the browser tab. */
export const titleTemplate = "%s | VoltService";

/** Consistent per-page metadata: canonical path + matching OG/Twitter fields. */
export function buildPageMetadata({ title, description, path }: PageMetadataInput): Metadata {
  const isHome = path === "/";
  return {
    // The home page's title is already complete, so it skips the template.
    title: isHome ? { absolute: title } : title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: isHome ? title : titleTemplate.replace("%s", title),
      description,
      url: path,
      type: "website",
      siteName: "VoltService",
      locale: "en_GB",
    },
  };
}
