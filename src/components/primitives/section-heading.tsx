/** A section's title with its introduction beside it, stacked on phones. */
export function SectionHeading({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:gap-20">
      <h2 className="type-h2 lg:w-140 lg:shrink-0">{title}</h2>
      <p className="type-lead text-ink-muted">{description}</p>
    </div>
  );
}
