import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/marketing/legal-page";
import { companyContent } from "@/lib/content/service/company-content";
import { legalPolicy } from "@/lib/content/service/legal-policy";
import { subbydocsPrivacyUrl, subbydocsUrl } from "@/lib/content/service/products";
import { buildPageMetadata } from "@/lib/seo/page-metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy policy",
  description:
    "How VOLTSERVICE LTD collects, uses and protects personal data, including people we contacted for research.",
  path: "/privacy",
});

const { legalName, jurisdiction, companyNumber, registeredOffice, email } = companyContent;
const mailtoHref = `mailto:${email}`;

// The /research address in our research emails redirects to the "research" id.
const sections: readonly LegalSection[] = [
  {
    id: "who",
    title: "Who we are",
    body: (
      <>
        <p>
          {legalName} (“VoltService”, “we”) is the controller of the personal data described here.
          We are registered in {jurisdiction}, company number {companyNumber}. Our registered office
          is {registeredOffice}. Contact us about anything in this policy at <a href={mailtoHref}>{email}</a>.
        </p>
      </>
    ),
  },
  {
    id: "website",
    title: "Visiting this website",
    body: (
      <>
        <p>
          This website doesn’t set cookies, and doesn’t use advertising or analytics. It doesn’t ask
          you to log in. Our hosting provider processes technical information such as your IP
          address to deliver pages and keep the service secure.
        </p>
      </>
    ),
  },
  {
    id: "enquiries",
    title: "When you contact us",
    body: (
      <>
        <p>
          If you email us, we receive what you choose to send: usually your name, email address,
          company and message.
        </p>
        <ul>
          <li>Why: to reply to you and, if you want, to prepare a proposal.</li>
          <li>
            Lawful basis: our legitimate interest in responding to enquiries, or steps you ask us to
            take before entering into a contract.
          </li>
          <li>
            How long: {legalPolicy.enquiryRetention}. If you become a client, we keep contract and
            invoice records for {legalPolicy.contractRetention}.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "research",
    title: "Research contacts",
    body: (
      <>
        <p>
          In late 2026 we emailed some small firms to ask how they collect insurance and RAMS from
          subcontractors. That research has ended and we no longer send those emails. If you
          received one, this section is for you.
        </p>
        <ul>
          <li>
            Where your details came from: your company’s own website and the public Companies House
            register.
          </li>
          <li>
            What we hold: your name, role, business email address and company name, plus anything
            you told us if you replied.
          </li>
          <li>
            Why: to understand how small contractors handle subcontractor paperwork. We won’t use
            your details to sell you anything, including Subbydocs.
          </li>
          <li>
            Lawful basis: our legitimate interest in understanding a business problem. We only
            contacted business addresses of limited companies.
          </li>
          <li>How long: {legalPolicy.researchRetention}, then deleted.</li>
          <li>
            To have them deleted sooner: email{" "}
            <a href={`${mailtoHref}?subject=${encodeURIComponent("No thanks: please remove me")}`}>
              {email}
            </a>
            . We’ll keep only a note of your email address so we never contact you again.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "subbydocs",
    title: "Subbydocs",
    body: (
      <>
        <p>
          Subbydocs is our product for collecting and checking subcontractor documents. If you visit{" "}
          <a href={subbydocsUrl}>subbydocs.com</a>, book a demo or use the demo, the{" "}
          <a href={subbydocsPrivacyUrl}>Subbydocs privacy notice</a> applies instead of this one. It
          explains what we collect, where it’s kept and for how long.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Who we share data with",
    body: (
      <>
        <p>
          We don’t sell or rent personal data. We share it only with the service providers we need
          to run the business (our email provider and our hosting provider, Google Cloud), who act
          on our instructions. Where a provider processes data outside the UK, we rely on UK
          adequacy regulations or approved contract clauses to protect it.
        </p>
      </>
    ),
  },
  {
    id: "rights",
    title: "Your rights",
    body: (
      <>
        <p>Under UK data protection law you can ask us to:</p>
        <ul>
          <li>give you a copy of the personal data we hold about you;</li>
          <li>correct it if it’s wrong;</li>
          <li>delete it;</li>
          <li>
            restrict how we use it, or object to us using it (including for research contact);
          </li>
          <li>move it to another organisation, where that applies.</li>
        </ul>
        <p>Email <a href={mailtoHref}>{email}</a>. We’ll respond within one month.</p>
      </>
    ),
  },
  {
    id: "complaints",
    title: "Complaints",
    body: (
      <>
        <p>
          Please tell us first so we can put it right. You can also complain to the Information
          Commissioner’s Office at{" "}
          <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer">
            ico.org.uk/make-a-complaint
          </a>{" "}
          or on 0303 123 1113.
        </p>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy."
      description="What personal data we collect, why, how long we keep it and how to ask us to stop."
      lastUpdated={legalPolicy.privacyLastUpdated}
      sections={sections}
    />
  );
}
