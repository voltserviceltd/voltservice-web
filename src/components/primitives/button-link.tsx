import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const variants = {
  /** The main action on charcoal. */
  volt: "border-volt bg-volt text-ink hover:border-volt-hover hover:bg-volt-hover",
  /** The main action on light backgrounds. */
  charcoal: "border-charcoal bg-charcoal text-on-dark hover:bg-charcoal-raised",
  /** A second action on charcoal. */
  outline: "border-line-strong text-on-dark hover:border-on-dark",
} as const;

export function buttonClasses(variant: keyof typeof variants, className?: string) {
  return cn(
    "type-label inline-flex min-h-13 items-center justify-center rounded-control border px-6 py-3 text-center transition-colors",
    variants[variant],
    className,
  );
}

type ButtonLinkProps = {
  href: string;
  variant: keyof typeof variants;
} & Omit<ComponentProps<"a">, "href">;

/** A link that looks like a button. Pages on this site use next/link; mailto uses a plain anchor. */
export function ButtonLink({ href, variant, className, ...rest }: ButtonLinkProps) {
  const classes = buttonClasses(variant, className);
  return href.startsWith("/") ? (
    <Link href={href} className={classes} {...rest} />
  ) : (
    <a href={href} className={classes} {...rest} />
  );
}
