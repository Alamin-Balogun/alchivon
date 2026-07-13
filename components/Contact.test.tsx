import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Contact } from "./Contact";

describe("Contact", () => {
  it("shows the WhatsApp link with the correct number", () => {
    render(<Contact />);
    const wa = screen.getByText("Chat on WhatsApp");
    expect(wa).toHaveAttribute("href", "https://wa.me/2348086048944");
  });
  it("shows both phone numbers", () => {
    render(<Contact />);
    expect(screen.getByText(/0808 604 8944/)).toBeInTheDocument();
    expect(screen.getByText(/0907 218 0305/)).toBeInTheDocument();
  });
});
