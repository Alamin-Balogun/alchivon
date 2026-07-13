import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Button } from "./Button";

describe("Button", () => {
  it("renders a plain anchor for mailto links", () => {
    render(<Button href="mailto:x@y.com">Start a project</Button>);
    const el = screen.getByText("Start a project");
    expect(el.tagName).toBe("A");
    expect(el).toHaveAttribute("href", "mailto:x@y.com");
  });
});
