import type { Metadata } from "next";
import Link from "next/link";
import { EmailPanel } from "@/components/marketing/email-panel";
import { PageHeading } from "@/components/primitives/page-heading";
import { Section } from "@/components/primitives/section";
import { contactContent } from "@/lib/content/service/contact-content";
import { buildPageMetadata } from "@/lib/seo/page-metadata";

export const metadata: Metadata = buildPageMetadata(contactContent.seo);

export default function ContactPage() {
  const { header, prompts } = contactContent;

  return (
    <>
      <PageHeading {...header} aside={<EmailPanel />} />

      <Section innerClassName="flex flex-col gap-7 lg:flex-row lg:gap-20">
        <div className="flex flex-col gap-4 lg:w-120 lg:shrink-0">
          <h2 className="type-h2">{prompts.title}</h2>
          <p className="type-lead text-ink-muted">{prompts.description}</p>
        </div>
        <div className="lg:grow">
          <ul>
            {prompts.items.map((prompt) => (
              <li key={prompt} className="type-h4 border-t border-line py-5.5">
                {prompt}
              </li>
            ))}
          </ul>
          <p className="type-small text-ink-muted">
            We use what you send to reply to you and, if you want, to prepare a proposal. Read our{" "}
            <Link href="/privacy" className="text-ink underline underline-offset-4">
              privacy policy
            </Link>
            .
          </p>
        </div>
      </Section>
    </>
  );
}
