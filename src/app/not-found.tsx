import type { Metadata } from "next";
import { ButtonLink } from "@/components/primitives/button-link";
import { Section } from "@/components/primitives/section";
import { contactRoute } from "@/lib/router/routes";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Section tone="dark" innerClassName="flex flex-col gap-5 lg:gap-7 lg:py-40">
      <h1 className="type-display">We can’t find that page.</h1>
      <p className="type-lead text-on-dark-muted">
        The address may have changed, or the link may be out of date.
      </p>
      <div className="flex flex-col gap-3 pt-3 sm:flex-row sm:gap-4">
        <ButtonLink href="/" variant="volt">
          Go to the home page
        </ButtonLink>
        <ButtonLink href={contactRoute.href} variant="outline">
          Contact us
        </ButtonLink>
      </div>
    </Section>
  );
}
