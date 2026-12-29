import { cn } from "@/lib/utils";

const paths = {
  out: "M6 14L14 6M14 13V6H7",
  down: "M10 4.5V15.5M14.5 11L10 15.5L5.5 11",
} as const;

/** "out" leads to another website, "down" to further down this page. */
export function ArrowIcon({
  direction,
  className,
}: {
  direction: keyof typeof paths;
  className?: string;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("size-5 shrink-0", className)}
    >
      <path d={paths[direction]} />
    </svg>
  );
}
