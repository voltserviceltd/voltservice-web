// Copy for "/". Products, services and the founder live in their own files.
export const homeContent = {
  seo: {
    title: "VoltService | London software studio",
    description:
      "VoltService is a London software studio. We build websites, apps and internal systems for businesses, and design, build and run products of our own.",
    path: "/",
  },
  hero: {
    // Set on three lines, as drawn; screen readers read the breaks as spaces.
    title: "Software for\nthe work around\nthe work.",
    description:
      "VoltService is a London software studio. We build websites, apps and internal systems for businesses, and we design, build and run products of our own.",
  },
  productMap: {
    title: "One company",
    description: "Services for clients, products of our own.",
    services: { name: "VoltService", description: "Services for businesses" },
  },
  products: {
    title: "Products we design, build and run.",
    description:
      "Our own products are the best evidence of how we work. Each one is a complete system: interface, server, security, release and support.",
  },
  principles: {
    title: "Built close to the problem.",
    description:
      "Most software doesn’t fail because a screen is missing. It fails because the awkward work around it was never understood. We start there.",
    points: [
      {
        title: "Start with real work",
        description:
          "A repeated invoice, a document chase, a group that can’t find each other. The problem has to exist before the product does.",
      },
      {
        title: "Ship the whole thing",
        description:
          "Interface, server, payments, security and release. A useful product is the complete system, not a polished front end.",
      },
      {
        title: "Make ownership clear",
        description:
          "Who can see it, approve it, change it and prove what happened. Records and permissions are part of the product.",
      },
    ],
  },
  services: {
    title: "What we build for clients.",
    description:
      "The same skills and standards, applied to your business. Software shaped around your work, not another platform to work around.",
  },
  process: {
    title: "How we work.",
    description:
      "You deal directly with the person building your software, from the first conversation to support after launch.",
    steps: [
      {
        title: "Understand the work",
        description:
          "Map the people, records, approvals and exceptions before choosing the technology.",
      },
      {
        title: "Build the smallest useful system",
        description: "Start with the part that removes real friction, then extend it with evidence.",
      },
      {
        title: "Launch properly",
        description: "Security, access control, testing and deployment are built in from the start.",
      },
      {
        title: "Stay accountable",
        description: "Products need ownership after release. We maintain what we ship.",
      },
    ],
  },
  about: { title: "The company behind the products." },
} as const;
