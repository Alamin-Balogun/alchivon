import { describe, it, expect } from "vitest";
import { DEMOS, getDemo } from "./demos";

describe("demos", () => {
  it("every demo has a unique slug", () => {
    const slugs = DEMOS.map((d) => d.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
  it("every demo has a live url and at least one image", () => {
    for (const d of DEMOS) {
      expect(d.liveUrl).toMatch(/^https?:\/\//);
      expect(d.images.length).toBeGreaterThan(0);
    }
  });
  it("getDemo finds by slug and returns undefined for misses", () => {
    expect(getDemo(DEMOS[0].slug)?.title).toBe(DEMOS[0].title);
    expect(getDemo("nope")).toBeUndefined();
  });
});
