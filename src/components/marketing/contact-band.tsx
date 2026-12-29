import { ButtonLink } from "@/components/primitives/button-link";
import { Section } from "@/components/primitives/section";
import { companyContent } from "@/lib/content/service/company-content";
import { contactContent, enquiryHref } from "@/lib/content/service/contact-content";
import { primaryCta } from "@/lib/router/routes";

/** The closing call to action above the footer. */
export function ContactBand() {
  return (
    <Section
      tone="dark"
      innerClassName="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-15 lg:py-28"
    >
      <div className="flex flex-col gap-5 lg:max-w-170">
        <h2 className="type-h2">{contactContent.band.title}</h2>
        <p className="type-lead text-on-dark-muted">{contactContent.band.description}</p>
      </div>
      <div className="flex flex-col gap-4 sm:items-start lg:items-end">
        <ButtonLink href={primaryCta.href} variant="volt">
          {primaryCta.label}
        </ButtonLink>
        <a href={enquiryHref} className="type-label w-fit underline-offset-4 hover:underline">
          {companyContent.email}
        </a>
      </div>
    </Section>
  );
}
