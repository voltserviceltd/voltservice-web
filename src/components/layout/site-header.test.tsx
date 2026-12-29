import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SiteHeader } from "@/components/layout/site-header";

vi.mock("next/navigation", () => ({ usePathname: () => "/services" }));

describe("SiteHeader", () => {
  beforeEach(() => {
    // jsdom has no matchMedia; the menu listens for the window growing past it.
    window.matchMedia = vi.fn().mockReturnValue({
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    });
  });

  function renderPage() {
    render(
      <>
        <SiteHeader />
        <main>Page</main>
      </>,
    );
    return { main: screen.getByText("Page"), user: userEvent.setup() };
  }

  it("marks the current page", () => {
    renderPage();
    expect(screen.getByRole("link", { name: "Services" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "About" })).not.toHaveAttribute("aria-current");
  });

  it("keeps focus out of the page while the menu covers it, until Escape", async () => {
    const { main, user } = renderPage();

    await user.click(screen.getByRole("button", { name: "Open menu" }));
    expect(screen.getByRole("button", { name: "Close menu" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    expect(main.inert).toBe(true);

    await user.keyboard("{Escape}");
    expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    expect(main.inert).toBe(false);
  });

  it("closes when a link is chosen, including links to a section of the same page", async () => {
    const { main, user } = renderPage();
    await user.click(screen.getByRole("button", { name: "Open menu" }));
    await user.click(screen.getByRole("link", { name: "Products" }));
    expect(main.inert).toBe(false);
  });
});
