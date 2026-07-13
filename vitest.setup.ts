import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";
import * as React from "react";

// jsdom has no IntersectionObserver, which `motion/react`'s `whileInView`
// relies on. Mock the library with passthrough components so Reveal's
// children render synchronously in tests without needing real viewport
// intersection behavior.
vi.mock("motion/react", () => ({
  LazyMotion: ({ children }: { children: React.ReactNode }) => children,
  domAnimation: {},
  m: new Proxy(
    {},
    {
      get:
        (_target, tag: string) =>
        ({
          children,
          initial: _initial,
          animate: _animate,
          whileInView: _whileInView,
          viewport: _viewport,
          transition: _transition,
          ...domProps
        }: {
          children?: React.ReactNode;
          initial?: unknown;
          animate?: unknown;
          whileInView?: unknown;
          viewport?: unknown;
          transition?: unknown;
          [key: string]: unknown;
        }) => React.createElement(tag, domProps, children),
    }
  ),
}));
