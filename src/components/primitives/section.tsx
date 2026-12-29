import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const tones = {
  paper: "",
  stone: "bg-stone",
  dark: "band-dark",
} as const;

type SectionProps = {
  tone?: keyof typeof tones;
  /** Padding and layout of the inner 1200px column. */
  innerClassName?: string;
} & ComponentProps<"section">;

/** A full-width band whose content sits in the shared 1200px column. */
export function Section({
  tone = "paper",
  className,
  innerClassName,
  children,
  ...rest
}: SectionProps) {
  return (
    <section className={cn(tones[tone], className)} {...rest}>
      <Container className={cn("py-18 lg:py-30", innerClassName)}>{children}</Container>
    </section>
  );
}

export function Container({ className, ...rest }: ComponentProps<"div">) {
  return <div className={cn("mx-auto max-w-310 px-5", className)} {...rest} />;
}
