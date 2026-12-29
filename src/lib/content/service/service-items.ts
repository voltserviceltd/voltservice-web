import type { ServiceItem } from "@/lib/content/domain/service-item";

// Shared by the home page (summary) and the Services page (full detail).
export const serviceItems: readonly ServiceItem[] = [
  {
    title: "Business websites",
    summary:
      "Clear, reliable websites that explain what your business does and help customers take action.",
    summaryIncludes: "Company sites, landing pages, booking and enquiry flows",
    description:
      "Clear, reliable websites that explain what your business does, help customers take action and give your company a stronger presence.",
    includes: [
      "Company websites",
      "Service and landing pages",
      "Booking and enquiry flows",
      "Pages you can edit yourself",
      "Performance and accessibility",
    ],
  },
  {
    title: "Web applications",
    summary: "Applications that help you manage customers, data, content and specialist processes.",
    summaryIncludes: "Customer portals, dashboards, booking systems",
    description:
      "Applications that help you manage customers, data, content, workflows and specialist processes.",
    includes: [
      "Customer portals",
      "Dashboards and reports",
      "Booking systems",
      "Workflow applications",
      "Admin panels",
    ],
  },
  {
    title: "Mobile apps",
    summary: "iPhone and Android apps, from first prototype to store release and updates.",
    summaryIncludes: "Prototypes, app builds, store releases",
    description:
      "iPhone and Android apps, from planning and first prototype to store release and later improvements.",
    includes: [
      "Planning a first version",
      "Prototypes",
      "App development",
      "Store releases",
      "New features",
    ],
  },
  {
    title: "Internal systems",
    summary: "Replace scattered spreadsheets and manual steps with one system that is easier to run.",
    summaryIncludes: "Internal tools, automation, role-based access",
    description:
      "Replace scattered spreadsheets, manual steps and disconnected tools with a system that is easier to run.",
    includes: [
      "Internal business tools",
      "Automated workflows",
      "Data capture",
      "Operational dashboards",
      "Role-based access",
    ],
  },
  {
    title: "Support and improvement",
    summary: "Fixes, maintenance and new features for software that is already live.",
    summaryIncludes: "Bug fixes, hosting, ongoing support",
    description:
      "Software needs to stay useful after launch. We look after websites and applications that are already live.",
    includes: [
      "Bug fixes",
      "Feature updates",
      "Performance improvements",
      "Hosting and deployment",
      "Ongoing support",
    ],
  },
];
