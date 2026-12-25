import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import PrivacyPage from "@/app/privacy/page";

describe("PrivacyPage", () => {
  it("tells research contacts the emails have ended and how to be deleted", () => {
    render(<PrivacyPage />);

    // /research redirects to this id, so links in the emails still land here.
    expect(screen.getByRole("heading", { level: 2, name: "Research contacts" })).toHaveAttribute("id", "research");
    expect(screen.getByText(/that research has ended/i)).toBeInTheDocument();
    expect(
      screen
        .getAllByRole("link", { name: "voltservice@metalbrain.net" })
        .some((link) => link.getAttribute("href")?.includes("please%20remove%20me")),
    ).toBe(true);
  });

  it("sends Subbydocs visitors to its own privacy notice", () => {
    render(<PrivacyPage />);
    expect(screen.getByRole("link", { name: "Subbydocs privacy notice" })).toHaveAttribute(
      "href",
      "https://subbydocs.com/privacy",
    );
  });
});
