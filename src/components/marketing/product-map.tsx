import Link from "next/link";
import { LogoMark } from "@/components/layout/logo";
import { ProductLogo } from "@/components/marketing/product-logo";
import { ArrowIcon } from "@/components/primitives/arrow-icon";
import { ExternalLink } from "@/components/primitives/external-link";
import { homeContent } from "@/lib/content/service/home-content";
import { products } from "@/lib/content/service/products";
import { sectionIds } from "@/lib/router/routes";

const rowClass = "group flex items-center gap-4 py-4.5";

function RowText({ name, detail }: { name: string; detail: string }) {
  return (
    <span className="min-w-0 grow">
      <span className="type-label block underline-offset-4 group-hover:underline">{name}</span>
      <span className="type-small block text-on-dark-muted">{detail}</span>
    </span>
  );
}

/** The company at a glance: its services, then each product with its own website. */
export function ProductMap() {
  const { title, description, services } = homeContent.productMap;

  return (
    <div className="w-full rounded-control border border-line-dark bg-charcoal-raised px-5 pt-6 pb-2 lg:max-w-130 lg:px-8 lg:pt-8 lg:pb-3">
      <h2 className="type-h4">{title}</h2>
      <p className="type-small mt-1 text-on-dark-muted">{description}</p>
      <ul className="mt-5 lg:mt-7">
        <li className="border-t border-line-dark">
          <Link href={`/#${sectionIds.services}`} className={rowClass}>
            <LogoMark className="size-11" />
            <RowText name={services.name} detail={services.description} />
            <ArrowIcon direction="down" className="text-volt" />
          </Link>
        </li>
        {products.map((product) => (
          <li key={product.id} className="border-t border-line-dark">
            <ExternalLink href={product.url} className={rowClass}>
              <ProductLogo product={product.id} />
              <RowText name={product.name} detail={product.status} />
              <ArrowIcon direction="out" className="text-volt" />
            </ExternalLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
