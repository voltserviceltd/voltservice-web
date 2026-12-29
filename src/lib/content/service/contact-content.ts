import { companyContent } from "@/lib/content/service/company-content";

// Copy for "/contact" and the contact band on other pages. Visitors email us
// directly: there is no form (see doc/companywebsite.md, "Current Contact Approach").
export const contactContent = {
  seo: {
    title: "Contact",
    description:
      "Email VoltService to start a project: a new website, an app, an internal system, or help with software you already have.",
    path: "/contact",
  },
  header: {
    title: "Start a project with VoltService.",
    description:
      "A new website, an app, an internal system, or help with software you already have. We’ll help you work out the best next step.",
  },
  panel: {
    title: "Email us directly",
    description: "Send a short outline of what you need built, improved or supported.",
    emailLabel: "Email VoltService",
    copyLabel: "Copy address",
    copiedLabel: "Copied",
    hint: "If your email app doesn’t open, copy the address instead.",
    copiedHint: "Address copied. Paste it into your email app.",
    copyFailedHint: "We couldn’t copy the address. Please select it above.",
  },
  prompts: {
    title: "Useful things to include.",
    description: "A few lines are enough. You don’t need a full brief.",
    items: [
      "What kind of software do you need help with?",
      "What business problem are you trying to solve?",
      "Is it a new build, an improvement, or support for something you already have?",
      "What is the best way to reply?",
    ],
  },
  band: {
    title: "Have work around the work?",
    description:
      "Tell us what takes too long today. Email a short outline and we’ll help you work out the best next step.",
  },
} as const;

export const enquiryHref = `mailto:${companyContent.email}?subject=${encodeURIComponent("Project enquiry for VoltService")}`;
