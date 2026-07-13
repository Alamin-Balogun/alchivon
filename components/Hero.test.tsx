import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Hero } from "./Hero";

describe("Hero", () => {
  it("shows the tagline and a working Start a project mailto CTA", () => {
    render(<Hero />);
    expect(screen.getByText("Innovate • Build • Elevate")).toBeInTheDocument();
    const cta = screen.getByText("Start a project");
    expect(cta).toHaveAttribute("href", expect.stringContaining("mailto:baloalamin27@gmail.com"));
  });
});
