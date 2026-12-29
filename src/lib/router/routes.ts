export type Route = {
  href: string;
  label: string;
};

export const sectionIds = {
  products: "products",
  services: "services",
  howWeWork: "how-we-work",
} as const;

export const productsRoute: Route = { href: `/#${sectionIds.products}`, label: "Products" };
export const contactRoute: Route = { href: "/contact", label: "Contact" };

/** Header links. Products and How we work are sections of the home page. */
export const primaryNavRoutes: readonly Route[] = [
  productsRoute,
  { href: "/services", label: "Services" },
  { href: `/#${sectionIds.howWeWork}`, label: "How we work" },
  { href: "/about", label: "About" },
  contactRoute,
];

/** The main action, shown as a button across the site. */
export const primaryCta: Route = { href: contactRoute.href, label: "Discuss a project" };

/** Legal pages, linked from the footer. */
export const legalRoutes: readonly Route[] = [
  { href: "/privacy", label: "Privacy policy" },
  { href: "/terms", label: "Terms of use" },
];
