import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Services } from "./Services";
import { SERVICES } from "@/content/services";

describe("Services", () => {
  it("renders every service title", () => {
    render(<Services />);
    for (const s of SERVICES) {
      expect(screen.getByText(s.title)).toBeInTheDocument();
    }
  });
});
