import { describe, expect, it } from "vitest";
import { primaryNavRoutes } from "@/lib/router/routes";

describe("routes", () => {
  it("has unique hrefs across primary nav", () => {
    const hrefs = primaryNavRoutes.map((route) => route.href);
    expect(new Set(hrefs).size).toBe(hrefs.length);
  });
});
