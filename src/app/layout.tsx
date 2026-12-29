import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { SiteLayoutContent } from "@/components/layout/site-layout-content";
import { homeContent } from "@/lib/content/service/home-content";
import { clientEnv } from "@/lib/env/env";
import { buildOrganizationJsonLd } from "@/lib/seo/organization-json-ld";
import { titleTemplate } from "@/lib/seo/page-metadata";
import { cn } from "@/lib/utils";
import "@/styles/globals.css";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

// The logo's wordmark only.
const bricolageGrotesque = Bricolage_Grotesque({
  variable: "--font-bricolage-grotesque",
  subsets: ["latin"],
  weight: ["800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(clientEnv.siteUrl),
  title: {
    default: homeContent.seo.title,
    template: titleTemplate,
  },
  description: homeContent.seo.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={cn(
        "h-full antialiased",
        instrumentSans.variable,
        bricolageGrotesque.variable,
        jetbrainsMono.variable,
      )}
    >
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildOrganizationJsonLd()),
          }}
        />
        <SiteLayoutContent>{children}</SiteLayoutContent>
      </body>
    </html>
  );
}
