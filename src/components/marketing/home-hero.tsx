import { ProductMap } from "@/components/marketing/product-map";
import { ButtonLink } from "@/components/primitives/button-link";
import { Container } from "@/components/primitives/section";
import { homeContent } from "@/lib/content/service/home-content";
import { primaryCta, productsRoute } from "@/lib/router/routes";

export function HomeHero() {
  const { title, description } = homeContent.hero;

  return (
    <section className="band-dark">
      <Container className="flex flex-col gap-8 py-12 lg:flex-row lg:items-center lg:justify-between lg:gap-15 lg:pt-22 lg:pb-26">
        <div className="flex flex-col gap-5 lg:max-w-140 lg:gap-7">
          <h1 className="type-display whitespace-pre-line">{title}</h1>
          <p className="type-lead text-on-dark-muted">{description}</p>
          <div className="flex flex-col gap-3 pt-3 sm:flex-row sm:gap-4">
            <ButtonLink href={primaryCta.href} variant="volt">
              {primaryCta.label}
            </ButtonLink>
            <ButtonLink href={productsRoute.href} variant="outline">
              See our products
            </ButtonLink>
          </div>
        </div>

        <ProductMap />
      </Container>
    </section>
  );
}
