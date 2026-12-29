/**
 * Old addresses that must keep working. next.config.ts serves them on Cloud Run;
 * Firebase Hosting reads its own copy in firebase.json (legacy-redirects.test.ts
 * fails if the two differ).
 */
export const legacyRedirects = [
  { source: "/projects", destination: "/#products" },
  { source: "/work", destination: "/#products" },
  { source: "/solutions", destination: "/services" },
  { source: "/technology", destination: "/about" },
  // Linked from the contractor research emails.
  { source: "/research", destination: "/privacy#research" },
] as const;
