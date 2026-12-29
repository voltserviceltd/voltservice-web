import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { EmailPanel } from "@/components/marketing/email-panel";
import { companyContent } from "@/lib/content/service/company-content";
import { contactContent } from "@/lib/content/service/contact-content";

const { panel } = contactContent;

describe("EmailPanel", () => {
  it("opens an email to us with a subject", () => {
    render(<EmailPanel />);
    expect(screen.getByRole("link", { name: panel.emailLabel })).toHaveAttribute(
      "href",
      `mailto:${companyContent.email}?subject=Project%20enquiry%20for%20VoltService`,
    );
  });

  it("copies the address and says so", async () => {
    const user = userEvent.setup();
    render(<EmailPanel />);
    await user.click(screen.getByRole("button", { name: panel.copyLabel }));
    expect(await navigator.clipboard.readText()).toBe(companyContent.email);
    expect(screen.getByRole("status")).toHaveTextContent(panel.copiedHint);
  });

  it("asks the visitor to select the address when copying is blocked", async () => {
    const user = userEvent.setup();
    vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(new Error("blocked"));
    render(<EmailPanel />);
    await user.click(screen.getByRole("button", { name: panel.copyLabel }));
    expect(screen.getByRole("status")).toHaveTextContent(panel.copyFailedHint);
  });
});
