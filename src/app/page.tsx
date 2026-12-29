import type { Metadata } from "next";
import { ContactBand } from "@/components/marketing/contact-band";
import { FounderPhoto } from "@/components/marketing/founder-photo";
import { HomeHero } from "@/components/marketing/home-hero";
import { ProcessSteps } from "@/components/marketing/process-steps";
import { ProductCard } from "@/components/marketing/product-card";
import { ServiceList } from "@/components/marketing/service-list";
import { ButtonLink } from "@/components/primitives/button-link";
import { FactList } from "@/components/primitives/fact-list";
import { Section } from "@/components/primitives/section";
import { SectionHeading } from "@/components/primitives/section-heading";
import { companyContent } from "@/lib/content/service/company-content";
import { founderContent } from "@/lib/content/service/founder-content";
import { homeContent } from "@/lib/content/service/home-content";
import { products } from "@/lib/content/service/products";
import { primaryCta, sectionIds } from "@/lib/router/routes";
import { buildPageMetadata } from "@/lib/seo/page-metadata";

export const metadata: Metadata = buildPageMetadata(homeContent.seo);

const companyFacts = [
  ["Registered name", companyContent.legalName],
  ["Company number", companyContent.companyNumber],
  ["Registered in", companyContent.jurisdiction],
] as const;

export default function HomePage() {
  const { principles, process, services, about } = homeContent;

  return (
    <>
      <HomeHero />

      <Section id={sectionIds.products} innerClassName="flex flex-col gap-9 lg:gap-16">
        <SectionHeading {...homeContent.products} />
        {/* Joined cards on wide screens: each overlaps its neighbour's border by 1px. */}
        <ul className="grid gap-4 lg:grid-cols-3 lg:gap-0 lg:pr-0.5">
          {products.map((product) => (
            <li key={product.id} className="lg:-mr-px">
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="stone" innerClassName="flex flex-col gap-9 lg:gap-16">
        <SectionHeading title={principles.title} description={principles.description} />
        <ul className="grid gap-9 lg:grid-cols-3">
          {principles.points.map((point) => (
            <li key={point.title} className="flex flex-col gap-3 border-t border-ink pt-6">
              <h3 className="type-h4">{point.title}</h3>
              <p className="type-body text-ink-muted">{point.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id={sectionIds.services} innerClassName="flex flex-col gap-8 lg:gap-14">
        <SectionHeading {...services} />
        <ServiceList />
      </Section>

      <Section
        id={sectionIds.howWeWork}
        innerClassName="flex flex-col gap-8 pt-0 lg:flex-row lg:gap-20 lg:pt-0"
      >
        <div className="flex flex-col gap-4 lg:w-120 lg:shrink-0 lg:gap-6">
          <h2 className="type-h2">{process.title}</h2>
          <p className="type-lead text-ink-muted">{process.description}</p>
          <ButtonLink href={primaryCta.href} variant="charcoal" className="mt-2 w-fit max-lg:hidden">
            {primaryCta.label}
          </ButtonLink>
        </div>
        <ProcessSteps />
        <ButtonLink href={primaryCta.href} variant="charcoal" className="sm:w-fit lg:hidden">
          {primaryCta.label}
        </ButtonLink>
      </Section>

      <Section
        tone="stone"
        innerClassName="flex flex-col gap-7 lg:flex-row lg:items-center lg:gap-20"
      >
        <FounderPhoto />
        <div className="flex flex-col gap-7 lg:gap-6">
          <h2 className="type-h2">{about.title}</h2>
          <blockquote className="type-lead">“{founderContent.quote}”</blockquote>
          <div>
            <p className="type-label">{founderContent.name}</p>
            <p className="type-small mt-0.5 text-ink-muted">{founderContent.role}</p>
          </div>
          <FactList facts={companyFacts} compact className="mt-2 max-sm:hidden" />
        </div>
      </Section>

      <ContactBand />
    </>
  );
}
