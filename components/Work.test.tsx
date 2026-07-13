import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Work } from "./Work";
import { DEMOS } from "@/content/demos";

describe("Work", () => {
  it("links each demo to its detail page", () => {
    render(<Work />);
    for (const d of DEMOS) {
      const link = screen.getByText(d.title).closest("a");
      expect(link).toHaveAttribute("href", `/work/${d.slug}`);
    }
  });
});
