import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/marketing/legal-page";
import { companyContent } from "@/lib/content/service/company-content";
import { legalPolicy } from "@/lib/content/service/legal-policy";
import { buildPageMetadata } from "@/lib/seo/page-metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of use",
  description: "Terms for using the VoltService website.",
  path: "/terms",
});

const { legalName, jurisdiction, companyNumber, registeredOffice, email } = companyContent;

const sections: readonly LegalSection[] = [
  {
    id: "about",
    title: "About us",
    body: (
      <p>
        This website is run by {legalName}, registered in {jurisdiction} (company number{" "}
        {companyNumber}), registered office {registeredOffice}.
      </p>
    ),
  },
  {
    id: "using",
    title: "Using this website",
    body: (
      <p>
        You may browse and share pages from this website for your own information. Please don’t copy
        our content, design or code for commercial use without asking first.
      </p>
    ),
  },
  {
    id: "information",
    title: "Information on this website",
    body: (
      <p>
        We keep the information here accurate and up to date, but it’s general information, not
        advice or an offer. Prices, scope and timings for any project are only set out in a written
        proposal agreed with you.
      </p>
    ),
  },
  {
    id: "links",
    title: "Links to other websites",
    body: (
      <p>
        We link to other websites, such as our products and Companies House. Each product’s website
        has its own terms and privacy notice. We aren’t responsible for the content of other
        companies’ websites or how they handle your data.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Liability",
    body: (
      <p>
        Nothing in these terms limits liability that can’t be limited by law. Otherwise, we aren’t
        liable for any loss arising from use of this website or reliance on its content.
      </p>
    ),
  },
  {
    id: "privacy",
    title: "Privacy",
    body: (
      <p>
        How we handle personal data is explained in our <Link href="/privacy">privacy policy</Link>.
      </p>
    ),
  },
  {
    id: "law",
    title: "Law",
    body: (
      <p>
        These terms are governed by the law of England and Wales, and its courts have jurisdiction.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        Questions about these terms: <a href={`mailto:${email}`}>{email}</a>.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of use."
      description="The terms for using this website. Work we do for clients is covered by a separate written agreement."
      lastUpdated={legalPolicy.termsLastUpdated}
      sections={sections}
    />
  );
}
