import Link from "next/link";
import { Logo } from "@/components/layout/logo";
import { ExternalLink } from "@/components/primitives/external-link";
import { Container } from "@/components/primitives/section";
import { buildLegalLine, companyContent } from "@/lib/content/service/company-content";
import { products } from "@/lib/content/service/products";
import { legalRoutes, primaryNavRoutes, productsRoute } from "@/lib/router/routes";
import { cn } from "@/lib/utils";

const linkClass = "inline-block py-0.5 hover:text-on-dark hover:underline underline-offset-4";

function FooterColumn({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <nav aria-label={title} className={cn("flex flex-col gap-2.5 lg:w-50", className)}>
      <p className="type-label">{title}</p>
      <ul className="type-small flex flex-col gap-1.5 text-on-dark-muted">{children}</ul>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="band-dark">
      <Container className="flex flex-col gap-8 pb-10 lg:gap-10 lg:pb-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line-dark pt-10 lg:flex lg:gap-12 lg:pt-14">
          <div className="col-span-2 flex flex-col gap-4 lg:grow lg:gap-5">
            <Logo />
            <p className="type-small max-w-75 text-on-dark-muted">
              A London software studio. Services for businesses, and products of our own.
            </p>
          </div>

          <FooterColumn title="Products" className="hidden lg:flex">
            {products.map((product) => (
              <li key={product.id}>
                <ExternalLink href={product.url} className={linkClass}>
                  {product.name}
                </ExternalLink>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Company">
            {primaryNavRoutes.map((route) => (
              // The wide layout has a Products column of its own.
              <li key={route.href} className={cn(route === productsRoute && "lg:hidden")}>
                <Link href={route.href} className={linkClass}>
                  {route.label}
                </Link>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Legal">
            {legalRoutes.map((route) => (
              <li key={route.href}>
                <Link href={route.href} className={linkClass}>
                  {route.label}
                </Link>
              </li>
            ))}
            <li>
              <ExternalLink href={companyContent.companiesHouseUrl} className={linkClass}>
                Companies House record
              </ExternalLink>
            </li>
          </FooterColumn>
        </div>

        <p className="type-small text-on-dark-muted">{buildLegalLine(new Date().getFullYear())}</p>
      </Container>
    </footer>
  );
}
