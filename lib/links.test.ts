import { describe, it, expect } from "vitest";
import { mailtoStartProject, whatsappHref } from "./links";

describe("links", () => {
  it("mailto targets the brand email", () => {
    expect(mailtoStartProject()).toContain("mailto:baloalamin27@gmail.com");
  });
  it("mailto includes an encoded subject", () => {
    expect(mailtoStartProject()).toContain("subject=Project%20inquiry");
  });
  it("whatsapp uses the +234 number without plus or spaces", () => {
    expect(whatsappHref()).toBe("https://wa.me/2348086048944");
  });
});
