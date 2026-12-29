import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import HomePage from "@/app/page";
import { products } from "@/lib/content/service/products";
import { sectionIds } from "@/lib/router/routes";

describe("HomePage", () => {
  it("reads the three-line heading as one sentence", () => {
    render(<HomePage />);
    expect(
      screen.getByRole("heading", { level: 1, name: /^Software for\sthe work around\sthe work\.$/ }),
    ).toBeInTheDocument();
  });

  it("links every main action to /contact", () => {
    render(<HomePage />);
    const actions = screen.getAllByRole("link", { name: "Discuss a project" });
    expect(actions.length).toBeGreaterThan(0);
    for (const link of actions) {
      expect(link).toHaveAttribute("href", "/contact");
    }
  });

  it.each(products)("links the $name card to its own website", (product) => {
    render(<HomePage />);
    const heading = screen.getByRole("heading", { level: 3, name: product.name });
    const card = within(heading.closest("article")!);
    expect(card.getByRole("link", { name: /opens in a new tab/ })).toHaveAttribute(
      "href",
      product.url,
    );
  });

  it("has every section the menu and redirects point to", () => {
    const { container } = render(<HomePage />);
    for (const id of Object.values(sectionIds)) {
      expect(container.querySelector(`#${id}`)).not.toBeNull();
    }
  });
});
