import { Container } from "@/components/primitives/section";
import { cn } from "@/lib/utils";

type PageHeadingProps = {
  title: string;
  description: string;
  /** Sits beside the copy on wide screens and below it on phones. */
  aside?: React.ReactNode;
};

/** The charcoal band that opens every page except the home and legal pages. */
export function PageHeading({ title, description, aside }: PageHeadingProps) {
  return (
    <section className="band-dark">
      <Container className="flex flex-col gap-7 pt-12 pb-14 lg:flex-row lg:items-center lg:justify-between lg:gap-15 lg:pt-22 lg:pb-26">
        <div className={cn("flex flex-col gap-5 lg:gap-7", aside ? "lg:max-w-150" : "lg:max-w-215")}>
          <h1 className="type-display">{title}</h1>
          <p className="type-lead max-w-170 text-on-dark-muted">{description}</p>
        </div>
        {aside}
      </Container>
    </section>
  );
}
