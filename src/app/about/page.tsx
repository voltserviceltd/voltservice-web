import type { Metadata } from "next";
import { ContactBand } from "@/components/marketing/contact-band";
import { FounderPhoto } from "@/components/marketing/founder-photo";
import { ExternalLink } from "@/components/primitives/external-link";
import { FactList } from "@/components/primitives/fact-list";
import { PageHeading } from "@/components/primitives/page-heading";
import { Section } from "@/components/primitives/section";
import { aboutContent } from "@/lib/content/service/about-content";
import { companyContent } from "@/lib/content/service/company-content";
import { founderContent } from "@/lib/content/service/founder-content";
import { buildPageMetadata } from "@/lib/seo/page-metadata";

export const metadata: Metadata = buildPageMetadata(aboutContent.seo);

const linkClass = "type-label w-fit underline underline-offset-4";

const companyDetails = [
  ["Company name", companyContent.legalName],
  ["Company number", companyContent.companyNumber],
  ["Registered in", companyContent.jurisdiction],
  ["Registered office", companyContent.registeredOffice],
  [
    "Email",
    <a
      key="email"
      href={`mailto:${companyContent.email}`}
      className="underline-offset-4 hover:underline"
    >
      {companyContent.email}
    </a>,
  ],
] as const;

export default function AboutPage() {
  const { header, company } = aboutContent;

  return (
    <>
      <PageHeading {...header} />

      <Section innerClassName="flex flex-col gap-7 lg:flex-row lg:items-center lg:gap-20">
        <FounderPhoto />
        <div className="flex flex-col gap-4.5 lg:gap-6">
          <div className="flex flex-col gap-1.5">
            <h2 className="type-h2">{founderContent.name}</h2>
            <p className="type-label text-ink-muted">{founderContent.role}</p>
          </div>
          {founderContent.paragraphs.map((paragraph) => (
            <p key={paragraph} className="type-lead text-ink-muted">
              {paragraph}
            </p>
          ))}
          <ExternalLink href={founderContent.linkedInUrl} className={linkClass}>
            {founderContent.linkedInLabel}
          </ExternalLink>
        </div>
      </Section>

      <Section tone="stone" innerClassName="flex flex-col gap-7 lg:flex-row lg:gap-20">
        <div className="flex flex-col gap-4 lg:w-120 lg:shrink-0">
          <h2 className="type-h2">{company.title}</h2>
          <p className="type-lead text-ink-muted">{company.description}</p>
          <ExternalLink href={companyContent.companiesHouseUrl} className={linkClass}>
            {company.linkLabel}
          </ExternalLink>
        </div>
        <FactList facts={companyDetails} className="lg:grow" />
      </Section>

      <ContactBand />
    </>
  );
}
