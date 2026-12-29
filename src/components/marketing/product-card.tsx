import { ProductLogo } from "@/components/marketing/product-logo";
import { ArrowIcon } from "@/components/primitives/arrow-icon";
import { ExternalLink } from "@/components/primitives/external-link";
import type { Product } from "@/lib/content/domain/product";

/** One product. The whole card is the link to its website. */
export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group relative flex h-full flex-col border border-line bg-surface px-6 pt-8 pb-6 sm:px-8">
      <div className="flex items-center justify-between gap-4">
        <ProductLogo product={product.id} />
        <p className="type-small inline-flex items-center gap-2 rounded-control border border-line-strong px-3 py-1">
          <span aria-hidden className="size-2 rounded-full border border-ink bg-volt" />
          {product.status}
        </p>
      </div>

      <div className="flex grow flex-col gap-2.5 pt-9 pb-8">
        <h3 className="type-h3">{product.name}</h3>
        <p className="type-label">{product.audience}</p>
        <p className="type-body text-ink-muted">{product.description}</p>
        <ul className="type-small flex flex-col gap-2 pt-3.5">
          {product.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </div>

      <ExternalLink
        href={product.url}
        className="type-label flex items-center border-t border-line pt-5 underline-offset-4 group-hover:underline after:absolute after:inset-0"
      >
        <span className="grow">{new URL(product.url).hostname}</span>
        <ArrowIcon direction="out" />
      </ExternalLink>
    </article>
  );
}
