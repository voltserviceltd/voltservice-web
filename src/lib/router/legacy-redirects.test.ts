import { describe, expect, it } from "vitest";
import firebaseConfig from "../../../firebase.json";
import { legacyRedirects } from "@/lib/router/legacy-redirects";

describe("legacy redirects", () => {
  it("are the same on Firebase Hosting as on Cloud Run", () => {
    expect(firebaseConfig.hosting.redirects).toEqual(
      legacyRedirects.map((redirect) => ({ ...redirect, type: 301 })),
    );
  });
});
