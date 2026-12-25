import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import manifest from "@/app/manifest";

const read = (file: string) => readFileSync(join(process.cwd(), "src/app", file));

describe("app icons", () => {
  // Google Search ignores SVG icons and recommends more than 48px.
  it("gives Google a favicon larger than 48px", () => {
    const ico = read("favicon.ico");
    const widths = Array.from({ length: ico.readUInt16LE(4) }, (_, i) => ico.readUInt8(6 + i * 16));
    expect(widths).toEqual([16, 32, 48, 96]);
  });

  it("declares manifest icons at their real size", () => {
    for (const { src, sizes } of manifest().icons ?? []) {
      const png = read(src);
      expect(`${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`).toBe(sizes);
    }
  });
});
