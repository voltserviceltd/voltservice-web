import { Container } from "@/components/primitives/section";

export type LegalSection = { id: string; title: string; body: React.ReactNode };

type LegalPageProps = {
  title: string;
  description: string;
  lastUpdated: string;
  sections: readonly LegalSection[];
};

/** Layout shared by the privacy policy and the terms: contents beside the text. */
export function LegalPage({ title, description, lastUpdated, sections }: LegalPageProps) {
  return (
    <>
      <section className="band-dark">
        <Container className="flex flex-col gap-4.5 pt-12 pb-14 lg:pt-16 lg:pb-18">
          <h1 className="type-display">{title}</h1>
          <p className="type-lead max-w-170 text-on-dark-muted">{description}</p>
          <p className="type-small text-on-dark-muted">Last updated: {lastUpdated}</p>
        </Container>
      </section>

      <Container className="flex flex-col gap-12 py-14 lg:flex-row lg:gap-25 lg:py-24">
        <nav aria-label="On this page" className="shrink-0 lg:w-75">
          <p className="type-label">On this page</p>
          <ul className="type-body mt-3 flex flex-col gap-3 text-ink-muted">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="underline-offset-4 hover:text-ink hover:underline"
                >
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <article className="flex max-w-180 min-w-0 flex-col gap-10 lg:gap-12">
          {sections.map((section) => (
            <section
              key={section.id}
              aria-labelledby={section.id}
              className="type-body flex flex-col gap-3 text-ink-muted [&_a]:break-words [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-4 [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-3 [&_ul]:pl-5"
            >
              <h2 id={section.id} className="type-h3 scroll-mt-8 text-ink">
                {section.title}
              </h2>
              {section.body}
            </section>
          ))}
        </article>
      </Container>
    </>
  );
}
