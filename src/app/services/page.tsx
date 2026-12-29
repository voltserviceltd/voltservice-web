import type { Metadata } from "next";
import { ContactBand } from "@/components/marketing/contact-band";
import { QuestionList } from "@/components/marketing/question-list";
import { ServiceDetails } from "@/components/marketing/service-details";
import { PageHeading } from "@/components/primitives/page-heading";
import { Section } from "@/components/primitives/section";
import { serviceItems } from "@/lib/content/service/service-items";
import { servicesContent } from "@/lib/content/service/services-content";
import { buildPageMetadata } from "@/lib/seo/page-metadata";

export const metadata: Metadata = buildPageMetadata(servicesContent.seo);

export default function ServicesPage() {
  return (
    <>
      <PageHeading {...servicesContent.header} />

      <Section aria-label="Our services" innerClassName="flex flex-col gap-14 lg:gap-20">
        {serviceItems.map((service) => (
          <ServiceDetails key={service.title} service={service} />
        ))}
      </Section>

      <Section
        tone="stone"
        innerClassName="flex flex-col gap-7 lg:flex-row lg:justify-between lg:gap-20"
      >
        <h2 className="type-h2 lg:w-100 lg:shrink-0">{servicesContent.questions.title}</h2>
        <QuestionList />
      </Section>

      <ContactBand />
    </>
  );
}
