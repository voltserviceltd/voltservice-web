"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Equal, X } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { ButtonLink } from "@/components/primitives/button-link";
import { Container } from "@/components/primitives/section";
import { companyContent } from "@/lib/content/service/company-content";
import { primaryCta, primaryNavRoutes } from "@/lib/router/routes";
import { cn } from "@/lib/utils";

const menuId = "primary-navigation";

/** Must match --breakpoint-nav in globals.css. */
const wideScreen = "(min-width: 860px)";

/**
 * While the phone menu covers the page: stop the page scrolling, keep keyboard
 * focus out of it, and close on Escape or when the window grows past the menu.
 */
function useMenuCoversPage(open: boolean, close: () => void) {
  useEffect(() => {
    if (!open) return;

    const covered = document.querySelectorAll<HTMLElement>("main, footer");
    const wide = window.matchMedia(wideScreen);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    covered.forEach((element) => (element.inert = true));
    document.documentElement.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    wide.addEventListener("change", close);

    return () => {
      covered.forEach((element) => (element.inert = false));
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
      wide.removeEventListener("change", close);
    };
  }, [open, close]);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [close] = useState(() => () => setOpen(false));
  useMenuCoversPage(open, close);

  return (
    <header className="band-dark relative z-50">
      <Container className="flex min-h-17 items-center justify-between gap-6 nav:min-h-21">
        <Logo />

        <button
          type="button"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((value) => !value)}
          className="-mr-2.5 inline-flex size-11 items-center justify-center nav:hidden"
        >
          {open ? <X aria-hidden className="size-6" /> : <Equal aria-hidden className="size-6" />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>

        <nav
          id={menuId}
          aria-label="Main"
          className={cn(
            "absolute inset-x-0 top-full h-[calc(100dvh-4.25rem)] flex-col overflow-y-auto bg-charcoal px-5 pt-4 pb-7",
            "nav:static nav:flex nav:h-auto nav:overflow-visible nav:p-0",
            open ? "flex" : "hidden",
          )}
        >
          <ul className="flex flex-col nav:flex-row nav:gap-9">
            {primaryNavRoutes.map((route) => (
              <li key={route.href} className="border-line-dark not-first:border-t nav:border-none">
                <Link
                  href={route.href}
                  onClick={close}
                  aria-current={pathname === route.href ? "page" : undefined}
                  className={cn(
                    "type-h3 block py-4.5",
                    "nav:type-label nav:border-b-2 nav:border-transparent nav:pt-2 nav:pb-1.5 nav:transition-colors nav:hover:border-line-strong",
                    "nav:aria-[current=page]:border-volt",
                  )}
                >
                  {route.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-col gap-4 nav:hidden">
            <ButtonLink href={primaryCta.href} variant="volt" onClick={close}>
              {primaryCta.label}
            </ButtonLink>
            <a href={`mailto:${companyContent.email}`} className="type-label w-fit py-1">
              {companyContent.email}
            </a>
          </div>
        </nav>
      </Container>
    </header>
  );
}
