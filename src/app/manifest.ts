import type { MetadataRoute } from "next";

// Required by the static export (next.config.ts).
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "VoltService Ltd",
    short_name: "VoltService",
    description:
      "A London software studio. Services for businesses, and products of our own.",
    start_url: "/",
    display: "standalone",
    background_color: "#f6f6f4",
    theme_color: "#1c1f23",
    icons: [
      {
        src: "/apple-icon.png",
        sizes: "192x192",
        type: "image/png",
      },
    ],
  };
}
