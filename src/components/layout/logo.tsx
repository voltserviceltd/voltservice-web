import Link from "next/link";
import { cn } from "@/lib/utils";

/** The Volt V. Same artwork as src/app/icon.svg. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 48 48" className={cn("shrink-0", className)}>
      <rect width="48" height="48" rx="11" className="fill-volt" />
      <path
        transform="translate(-.25 -.75)"
        d="M5.5 9.5H16l6.2 16L29.5 7h12L35 19h8L19 42.5Z"
        className="fill-logo-ink"
      />
    </svg>
  );
}

/** The mark with the wordmark, for charcoal backgrounds. Links to the home page. */
export function Logo() {
  return (
    <Link
      href="/"
      className="inline-flex w-fit items-center gap-3 text-logo-cream"
    >
      <LogoMark className="size-10" />
      <span className="inline-flex items-baseline gap-1.5 leading-none">
        <span className="font-wordmark text-[1.75rem] font-extrabold tracking-[-0.03em]">
          VoltService
        </span>
        <span className="font-mono text-[0.8125rem] font-medium opacity-70">LTD</span>
      </span>
      <span className="sr-only"> home</span>
    </Link>
  );
}
