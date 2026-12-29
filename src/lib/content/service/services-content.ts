import { founderContent } from "@/lib/content/service/founder-content";

// Copy for "/services". The services themselves are in service-items.ts.
export const servicesContent = {
  seo: {
    title: "Services",
    description:
      "Business websites, web applications, mobile apps, internal systems and ongoing support from VoltService, a London software studio.",
    path: "/services",
  },
  header: {
    title: "Services that support real work.",
    description:
      "From planning and design through to development, launch and improvement, shaped around how your business already works.",
  },
  questions: {
    title: "Common questions.",
    items: [
      {
        question: "Do you build mobile apps as well as websites?",
        answer:
          "Yes. PaySmart is live on Android and VoltConnect is live on the App Store. We designed, built and run both.",
      },
      {
        question: "Who will I work with?",
        answer: `You deal directly with ${founderContent.name}, who shapes and builds your software. Other specialists join when the work needs them.`,
      },
      {
        question: "Can you improve software we already have?",
        answer:
          "Yes. We support existing websites and applications with fixes, improvements, maintenance and technical guidance.",
      },
      {
        question: "How much will it cost?",
        answer:
          "It depends on the work. You get a written proposal with the scope, price and timing before anything starts.",
      },
      {
        question: "What happens after launch?",
        answer: "We can host it, fix problems and keep improving it as your business changes.",
      },
    ],
  },
} as const;
