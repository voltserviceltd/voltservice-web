"use client";

import { useState } from "react";
import { ButtonLink, buttonClasses } from "@/components/primitives/button-link";
import { companyContent } from "@/lib/content/service/company-content";
import { contactContent, enquiryHref } from "@/lib/content/service/contact-content";

const { panel } = contactContent;

type CopyState = "idle" | "copied" | "failed";

const hints: Record<CopyState, string> = {
  idle: panel.hint,
  copied: panel.copiedHint,
  failed: panel.copyFailedHint,
};

/** Email us, or copy the address when the device has no email app set up. */
export function EmailPanel() {
  const [copyState, setCopyState] = useState<CopyState>("idle");

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(companyContent.email);
      setCopyState("copied");
    } catch {
      // No clipboard access, for example in an in-app browser.
      setCopyState("failed");
    }
  }

  return (
    <div className="flex w-full flex-col gap-5 rounded-control border border-line-dark bg-charcoal-raised px-5 py-6 lg:max-w-120 lg:gap-6 lg:p-8">
      <div className="flex flex-col gap-2">
        <h2 className="type-h4">{panel.title}</h2>
        <p className="type-body text-on-dark-muted">{panel.description}</p>
      </div>
      <p className="type-h4 break-words select-all">{companyContent.email}</p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <ButtonLink href={enquiryHref} variant="volt">
          {panel.emailLabel}
        </ButtonLink>
        <button type="button" onClick={copyAddress} className={buttonClasses("outline")}>
          {copyState === "copied" ? panel.copiedLabel : panel.copyLabel}
        </button>
      </div>
      <p role="status" className="type-small text-on-dark-muted">
        {hints[copyState]}
      </p>
    </div>
  );
}
