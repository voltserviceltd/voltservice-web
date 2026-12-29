import type { Product } from "@/lib/content/domain/product";

export const subbydocsUrl = "https://subbydocs.com";
export const subbydocsPrivacyUrl = `${subbydocsUrl}/privacy`;

// Shown on the home page and in the footer. Keep each status in step with the stores.
export const products = [
  {
    id: "paysmart",
    name: "PaySmart",
    status: "Android, live",
    audience: "For shift workers and freelancers",
    description:
      "Weekly invoices without the end-of-week scramble, built from a real invoicing routine.",
    features: ["Invoice creation", "Clients and billable hours", "Free plan to start"],
    url: "https://pay-smart.net",
  },
  {
    id: "voltconnect",
    name: "VoltConnect",
    status: "iOS, live",
    audience: "For people building software",
    description:
      "Find focused groups, join real projects and contribute with other developers, designers and founders.",
    features: ["Groups and projects", "GitHub-linked contributions", "Localised, including Arabic"],
    url: "https://voltconnects.io",
  },
  {
    id: "subbydocs",
    name: "Subbydocs",
    status: "Web, private demo",
    audience: "For UK contractors",
    description:
      "Collect subcontractor insurance and RAMS before work starts, with every decision kept on record.",
    features: ["Private upload links", "Accept or request changes", "Missing and expiry tracking"],
    url: subbydocsUrl,
  },
] as const satisfies readonly Product[];
