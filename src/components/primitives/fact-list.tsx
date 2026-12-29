import { cn } from "@/lib/utils";

export type Fact = readonly [term: string, detail: React.ReactNode];

/** Ruled rows of company facts: term on the left, detail on the right. */
export function FactList({
  facts,
  compact = false,
  className,
}: {
  facts: readonly Fact[];
  compact?: boolean;
  className?: string;
}) {
  return (
    <dl className={className}>
      {facts.map(([term, detail]) => (
        <div
          key={term}
          className={cn(
            "flex flex-col gap-0.5 border-t border-line-strong sm:flex-row sm:gap-6",
            compact ? "type-small py-3" : "type-body py-4",
          )}
        >
          <dt className={cn("shrink-0 text-ink-muted", compact ? "sm:w-45" : "sm:w-50")}>{term}</dt>
          <dd className="min-w-0 break-words">{detail}</dd>
        </div>
      ))}
    </dl>
  );
}
