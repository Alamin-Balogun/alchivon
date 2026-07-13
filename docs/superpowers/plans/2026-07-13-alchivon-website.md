# Alchivon Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build Alchivon's marketing website — one dense homepage plus `/work/[slug]`, `/game`, and a custom 404 — whose single job is to convert visitors into client-work emails.

**Architecture:** Next.js App Router, fully static (`output: "export"`), no server or database. All copy and demo entries live in typed content files under `content/` so text edits and new demos never touch components. Presentational React components under `components/`, assembled by `app/page.tsx`. Motion is restrained (`motion/react`, LazyMotion) and honors reduced-motion globally.

**Tech Stack:** Next.js 15 (App Router, TypeScript), Tailwind CSS v4, `motion/react`, `lucide-react`, Vitest + @testing-library/react (jsdom) for tests.

## Global Constraints

- Node 24, npm. Package manager: `npm`.
- Design system: owner's **Interface Taste** doc, **calm-density profile**. Non-negotiable Layer-0 rules apply (keyboard/high-frequency surfaces never animate; `prefers-reduced-motion` honored; concentric radii; `tabular-nums`; no `scale(0)`; no linear/ease-in on tactile UI).
- Background: **pure/near-black**. Accent: **one** color, electric cyan-blue `oklch(0.72 0.15 230)`, shades by moving L only. No second accent.
- **No glow on UI chrome.** Glow is allowed only in the logo mark and, at most, the single game-teaser delight moment.
- Contact constants (exact): email `baloalamin27@gmail.com`; WhatsApp `https://wa.me/2348086048944`; displayed numbers `0808 604 8944` and `0907 218 0305`. Country code +234 assumed.
- Tagline (exact): `Innovate • Build • Elevate`.
- Primary CTA label (exact, consistent everywhere): `Start a project`.
- Logo source: `C:\Users\Hp\Documents\ALCHIVON\IMG-20260713-WA0014.jpg` → copy into `public/logo.jpg`.
- No stock imagery, decorative gradients, spinners, confetti, or "Are you sure?" dialogs.
- Static export only — no server components fetching data, no API routes, no DB.

---

## File Structure

```
alchivon/
  app/
    layout.tsx              # root: fonts, metadata, MotionConfig(reducedMotion=user)
    globals.css             # Tailwind v4 import + OKLCH theme tokens
    page.tsx                # homepage — assembles sections
    not-found.tsx           # custom 404
    sitemap.ts              # static sitemap
    robots.ts               # robots.txt
    game/page.tsx           # game teaser
    work/[slug]/page.tsx    # demo detail (generateStaticParams)
  components/
    Logo.tsx                # AC monogram image + optional wordmark
    Nav.tsx                 # sticky anchor nav
    Hero.tsx                # headline + tagline + CTA
    Services.tsx            # service cards
    Work.tsx                # demo grid
    Process.tsx             # 4-step row
    GameTeaser.tsx          # unannounced-game band (the one delight moment)
    Contact.tsx             # email copy button + WhatsApp + numbers
    Footer.tsx              # wordmark + year
    Reveal.tsx              # scroll-in stagger wrapper (motion)
    ui/Button.tsx           # link/button, press state
    ui/Card.tsx             # shadow-edge surface
  content/
    site.ts                 # SITE constants (email, whatsapp, tagline, nav)
    services.ts             # SERVICES: Service[]
    demos.ts                # DEMOS: Demo[] + getDemo(slug)
    process.ts              # STEPS: Step[]
  lib/
    utils.ts                # cn()
    links.ts                # mailtoStartProject(), whatsappHref()
  public/
    logo.jpg
  next.config.ts
  tsconfig.json
  vitest.config.ts
  vitest.setup.ts
  package.json
```

---

## Task 1: Scaffold project, theme, and test harness

**Files:**
- Create: `alchivon/package.json`, `next.config.ts`, `tsconfig.json`, `app/globals.css`, `app/layout.tsx`, `app/page.tsx` (temporary), `lib/utils.ts`, `vitest.config.ts`, `vitest.setup.ts`, `public/logo.jpg`
- Test: `lib/utils.test.ts`

**Interfaces:**
- Produces: `cn(...classes)` from `lib/utils.ts`; a running Next.js app with theme tokens `--background`, `--foreground`, `--foreground-muted`, `--accent`, `--surface`.

- [ ] **Step 1: Scaffold Next.js app in the existing repo**

The repo `C:\Users\Hp\alchivon` already exists (contains `docs/`). Scaffold into it:

```bash
cd /c/Users/Hp/alchivon
npx create-next-app@latest . --typescript --tailwind --app --eslint --src-dir=false --import-alias "@/*" --no-turbopack --yes
```
Expected: files generated; existing `docs/` preserved. If prompted about a non-empty directory, accept continuing.

- [ ] **Step 2: Install runtime and test dependencies**

```bash
npm install motion lucide-react
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom @vitejs/plugin-react
```
Expected: installs succeed.

- [ ] **Step 3: Copy the logo into public/**

```bash
cp "/c/Users/Hp/Documents/ALCHIVON/IMG-20260713-WA0014.jpg" public/logo.jpg
```
Expected: `public/logo.jpg` exists.

- [ ] **Step 4: Configure static export in `next.config.ts`**

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
```

- [ ] **Step 5: Write theme tokens in `app/globals.css`**

Replace the file contents with:

```css
@import "tailwindcss";

@theme {
  --color-background: oklch(0.14 0.005 250);
  --color-surface: oklch(0.18 0.006 250);
  --color-foreground: oklch(0.96 0.005 250);
  --color-foreground-muted: oklch(0.68 0.01 250);
  --color-accent: oklch(0.72 0.15 230);
  --color-accent-soft: oklch(0.62 0.13 230);
}

:root {
  color-scheme: dark;
}

html {
  scroll-behavior: smooth;
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
}

body {
  background: var(--color-background);
  color: var(--color-foreground);
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
```

- [ ] **Step 6: Write `lib/utils.ts`**

```ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```
Then: `npm install clsx tailwind-merge`

- [ ] **Step 7: Write the failing test `lib/utils.test.ts`**

```ts
import { describe, it, expect } from "vitest";
import { cn } from "./utils";

describe("cn", () => {
  it("merges class names", () => {
    expect(cn("a", "b")).toBe("a b");
  });
  it("dedupes conflicting tailwind classes, last wins", () => {
    expect(cn("px-2", "px-4")).toBe("px-4");
  });
  it("drops falsy values", () => {
    expect(cn("a", false, null, undefined, "b")).toBe("a b");
  });
});
```

- [ ] **Step 8: Add vitest config and setup**

`vitest.config.ts`:
```ts
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
  },
  resolve: {
    alias: { "@": path.resolve(__dirname, ".") },
  },
});
```

`vitest.setup.ts`:
```ts
import "@testing-library/jest-dom/vitest";
```

Add to `package.json` `"scripts"`:
```json
"test": "vitest run",
"test:watch": "vitest"
```

- [ ] **Step 9: Run the test — verify it passes**

Run: `npm run test`
Expected: 3 passing tests in `lib/utils.test.ts`.

- [ ] **Step 10: Replace `app/layout.tsx` with brand fonts + MotionConfig**

```tsx
import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import { MotionConfig } from "motion/react";
import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Alchivon — Websites & apps that work",
  description:
    "Alchivon builds websites and apps for businesses. Innovate • Build • Elevate.",
  metadataBase: new URL("https://alchivon.com"),
  openGraph: {
    title: "Alchivon — Websites & apps that work",
    description: "We build websites and apps for businesses.",
    images: ["/logo.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-[family-name:var(--font-body)]">
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
```
Note: `MotionConfig` requires this file to be allowed as client boundary for the provider. If Next flags it, wrap `MotionConfig` in a tiny `"use client"` `components/MotionProvider.tsx` and use that here instead.

- [ ] **Step 11: Temporary homepage to verify build**

`app/page.tsx`:
```tsx
export default function Home() {
  return <main className="p-8 text-2xl">Alchivon — coming together.</main>;
}
```

- [ ] **Step 12: Verify dev server and build**

Run: `npm run build`
Expected: build succeeds, static export to `out/`.

- [ ] **Step 13: Commit**

```bash
git add -A
git commit -m "chore: scaffold Next.js app, theme tokens, test harness"
```

---

## Task 2: Content model and link builders

**Files:**
- Create: `content/site.ts`, `content/services.ts`, `content/process.ts`, `content/demos.ts`, `lib/links.ts`
- Test: `lib/links.test.ts`, `content/demos.test.ts`

**Interfaces:**
- Produces:
  - `SITE = { email, whatsappNumber, phones: string[], tagline, ctaLabel, nav: {label,href}[] }`
  - `SERVICES: { title: string; what: string; gets: string }[]`
  - `STEPS: { n: number; title: string; detail: string }[]`
  - `type Demo = { slug: string; title: string; summary: string; demonstrates: string; stack: string[]; liveUrl: string; images: string[] }`
  - `DEMOS: Demo[]`, `getDemo(slug: string): Demo | undefined`
  - `mailtoStartProject(): string`, `whatsappHref(): string`

- [ ] **Step 1: Write `content/site.ts`**

```ts
export const SITE = {
  name: "Alchivon",
  tagline: "Innovate • Build • Elevate",
  ctaLabel: "Start a project",
  email: "baloalamin27@gmail.com",
  whatsappNumber: "2348086048944",
  phones: ["0808 604 8944", "0907 218 0305"],
  nav: [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ],
} as const;
```

- [ ] **Step 2: Write `lib/links.ts`**

```ts
import { SITE } from "@/content/site";

export function mailtoStartProject(): string {
  const subject = encodeURIComponent("Project inquiry — Alchivon");
  const body = encodeURIComponent(
    "Hi Alchivon,\n\nI'd like to talk about a project.\n\nWhat I need:\nTimeline:\nBudget range:\n"
  );
  return `mailto:${SITE.email}?subject=${subject}&body=${body}`;
}

export function whatsappHref(): string {
  return `https://wa.me/${SITE.whatsappNumber}`;
}
```

- [ ] **Step 3: Write failing test `lib/links.test.ts`**

```ts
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
```

- [ ] **Step 4: Run — verify pass**

Run: `npm run test -- links`
Expected: 3 passing.

- [ ] **Step 5: Write `content/services.ts`**

```ts
export type Service = { title: string; what: string; gets: string };

export const SERVICES: Service[] = [
  {
    title: "Websites",
    what: "Marketing sites, landing pages, and company sites built to load fast and read clearly.",
    gets: "A site that works on every phone and makes visitors take you seriously.",
  },
  {
    title: "Web apps",
    what: "Dashboards, tools, and booking or account flows built with modern, maintainable code.",
    gets: "Software your customers can actually use, without the agency lock-in.",
  },
  {
    title: "Mobile apps",
    what: "Cross-platform apps for Android and iOS from a single, well-structured codebase.",
    gets: "One app, both stores, shipped without doubling the budget.",
  },
  {
    title: "Ongoing support",
    what: "Updates, fixes, and improvements after launch, on a simple monthly arrangement.",
    gets: "Someone who already knows your build, a message away.",
  },
];
```

- [ ] **Step 6: Write `content/process.ts`**

```ts
export type Step = { n: number; title: string; detail: string };

export const STEPS: Step[] = [
  { n: 1, title: "Talk", detail: "You tell us what you need. We ask the sharp questions." },
  { n: 2, title: "Scope", detail: "A clear plan, price, and timeline before any code." },
  { n: 3, title: "Build", detail: "We build in the open and show progress as it lands." },
  { n: 4, title: "Launch", detail: "It ships, it works, and we stay reachable after." },
];
```

- [ ] **Step 7: Write `content/demos.ts` (2 placeholder entries)**

```ts
export type Demo = {
  slug: string;
  title: string;
  summary: string;
  demonstrates: string;
  stack: string[];
  liveUrl: string;
  images: string[];
};

export const DEMOS: Demo[] = [
  {
    slug: "demo-storefront",
    title: "Storefront demo",
    summary: "A fast product landing page with a clean checkout-style flow.",
    demonstrates:
      "Responsive layout, fast first load, and a conversion-focused single page.",
    stack: ["Next.js", "Tailwind CSS", "TypeScript"],
    liveUrl: "https://example.com",
    images: ["/logo.jpg"],
  },
  {
    slug: "demo-dashboard",
    title: "Dashboard demo",
    summary: "A simple analytics dashboard showing data-dense UI done calmly.",
    demonstrates: "Clear data display, tabular numbers, and readable dense layouts.",
    stack: ["Next.js", "Tailwind CSS", "TypeScript"],
    liveUrl: "https://example.com",
    images: ["/logo.jpg"],
  },
];

export function getDemo(slug: string): Demo | undefined {
  return DEMOS.find((d) => d.slug === slug);
}
```

- [ ] **Step 8: Write failing test `content/demos.test.ts`**

```ts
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
```

- [ ] **Step 9: Run tests — verify pass**

Run: `npm run test`
Expected: all content + links + utils tests pass.

- [ ] **Step 10: Commit**

```bash
git add -A
git commit -m "feat: content model (site, services, process, demos) and link builders"
```

---

## Task 3: UI primitives — Button, Card, Reveal, Logo

**Files:**
- Create: `components/ui/Button.tsx`, `components/ui/Card.tsx`, `components/Reveal.tsx`, `components/Logo.tsx`
- Test: `components/ui/Button.test.tsx`

**Interfaces:**
- Consumes: `cn` from `@/lib/utils`.
- Produces:
  - `<Button href variant="primary"|"ghost" className>` — renders an `<a>`; `active:scale-[0.97]`.
  - `<Card className>` — shadow-edge surface with inset top highlight.
  - `<Reveal delay?>` — client component; fades children up+blur on scroll-in, disabled under reduced motion.
  - `<Logo withWordmark? className>` — the AC monogram image, optional wordmark text.

- [ ] **Step 1: Write `components/ui/Button.tsx`**

```tsx
import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
};

export function Button({ href, children, variant = "primary", className }: Props) {
  const external = href.startsWith("http") || href.startsWith("mailto");
  const base =
    "inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-medium transition-transform duration-200 ease-out active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
  const styles =
    variant === "primary"
      ? "bg-accent text-background shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] hover:brightness-110"
      : "text-foreground-muted hover:text-foreground";
  const cls = cn(base, styles, className);

  if (external) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
```

- [ ] **Step 2: Write failing test `components/ui/Button.test.tsx`**

```tsx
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
```

- [ ] **Step 3: Run — verify pass**

Run: `npm run test -- Button`
Expected: passing.

- [ ] **Step 4: Write `components/ui/Card.tsx`**

```tsx
import { cn } from "@/lib/utils";

export function Card({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-surface p-6",
        "shadow-[inset_0_1px_0_rgba(255,255,255,0.06),_0_1px_2px_rgba(0,0,0,0.4)]",
        className
      )}
    >
      {children}
    </div>
  );
}
```

- [ ] **Step 5: Write `components/Reveal.tsx`**

```tsx
"use client";

import { LazyMotion, domAnimation, m } from "motion/react";

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <LazyMotion features={domAnimation}>
      <m.div
        className={className}
        initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay }}
      >
        {children}
      </m.div>
    </LazyMotion>
  );
}
```
Note: `MotionConfig reducedMotion="user"` in the layout neutralizes these transforms for users who ask for reduced motion — no extra handling needed here.

- [ ] **Step 6: Write `components/Logo.tsx`**

```tsx
import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({
  withWordmark = false,
  className,
}: {
  withWordmark?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <Image
        src="/logo.jpg"
        alt="Alchivon"
        width={36}
        height={36}
        className="h-9 w-9 rounded-md object-contain"
        priority
      />
      {withWordmark && (
        <span className="font-[family-name:var(--font-display)] text-lg tracking-[0.2em] uppercase">
          Alchivon
        </span>
      )}
    </span>
  );
}
```
Note: the supplied logo is a full lockup on black; `object-contain` crops acceptably for the monogram at nav size. During QA (Task 8) confirm it reads well; if not, replace `public/logo.jpg` with a cropped monogram-only asset — no code change needed.

- [ ] **Step 7: Run full test suite**

Run: `npm run test`
Expected: all passing.

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "feat: UI primitives — Button, Card, Reveal, Logo"
```

---

## Task 4: Nav and Hero

**Files:**
- Create: `components/Nav.tsx`, `components/Hero.tsx`
- Test: `components/Hero.test.tsx`

**Interfaces:**
- Consumes: `SITE`, `mailtoStartProject`, `Button`, `Logo`, `Reveal`.
- Produces: `<Nav />`, `<Hero />` (default exports not used — named exports).

- [ ] **Step 1: Write `components/Nav.tsx`**

```tsx
import { SITE } from "@/content/site";
import { Logo } from "./Logo";
import { Button } from "./ui/Button";
import { mailtoStartProject } from "@/lib/links";

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-background/70 backdrop-blur-md">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <a href="#top" aria-label="Alchivon home">
          <Logo withWordmark />
        </a>
        <div className="flex items-center gap-6">
          <ul className="hidden items-center gap-6 text-sm text-foreground-muted sm:flex">
            {SITE.nav.map((item) => (
              <li key={item.href}>
                <a className="transition-colors hover:text-foreground" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <Button href={mailtoStartProject()} className="hidden sm:inline-flex">
            {SITE.ctaLabel}
          </Button>
        </div>
      </nav>
    </header>
  );
}
```

- [ ] **Step 2: Write `components/Hero.tsx`**

```tsx
import { SITE } from "@/content/site";
import { Button } from "./ui/Button";
import { Reveal } from "./Reveal";
import { mailtoStartProject } from "@/lib/links";

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-5xl px-4 pt-24 pb-20 sm:pt-32">
      <Reveal>
        <p className="mb-6 font-[family-name:var(--font-display)] text-xs uppercase tracking-[0.24em] text-accent">
          {SITE.tagline}
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h1 className="max-w-3xl text-balance font-[family-name:var(--font-display)] text-4xl font-semibold leading-tight sm:text-6xl">
          We build websites and apps that actually work.
        </h1>
      </Reveal>
      <Reveal delay={0.16}>
        <p className="mt-6 max-w-xl text-pretty text-lg text-foreground-muted">
          Alchivon is a small studio that ships fast, maintainable software for
          businesses — and builds its own products on the side.
        </p>
      </Reveal>
      <Reveal delay={0.24}>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Button href={mailtoStartProject()}>{SITE.ctaLabel}</Button>
          <Button href="#work" variant="ghost">
            See our work
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
```

- [ ] **Step 3: Write failing test `components/Hero.test.tsx`**

```tsx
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
```
Note: `Reveal` uses `motion/react`; if jsdom errors on `whileInView`, the test still renders children synchronously. If it throws, mock motion in `vitest.setup.ts` with `vi.mock("motion/react")` returning passthrough `m.div`. Add that mock only if needed.

- [ ] **Step 4: Run — verify pass**

Run: `npm run test -- Hero`
Expected: passing (add the motion mock from the note if it fails).

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: Nav and Hero sections"
```

---

## Task 5: Services and Process sections

**Files:**
- Create: `components/Services.tsx`, `components/Process.tsx`
- Test: `components/Services.test.tsx`

**Interfaces:**
- Consumes: `SERVICES`, `STEPS`, `Card`, `Reveal`, `Button`, `SITE`, `mailtoStartProject`.
- Produces: `<Services />` (renders `id="services"`), `<Process />`.

- [ ] **Step 1: Write `components/Services.tsx`**

```tsx
import { SERVICES } from "@/content/services";
import { SITE } from "@/content/site";
import { Card } from "./ui/Card";
import { Reveal } from "./Reveal";
import { mailtoStartProject } from "@/lib/links";

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-5xl px-4 py-20">
      <Reveal>
        <p className="mb-3 text-xs uppercase tracking-[0.18em] text-foreground-muted">
          Services
        </p>
        <h2 className="text-balance font-[family-name:var(--font-display)] text-3xl font-semibold sm:text-4xl">
          What we build
        </h2>
      </Reveal>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {SERVICES.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.06}>
            <Card className="h-full">
              <h3 className="font-[family-name:var(--font-display)] text-xl font-medium">
                {s.title}
              </h3>
              <p className="mt-3 text-pretty text-foreground-muted">{s.what}</p>
              <p className="mt-3 text-pretty text-foreground">{s.gets}</p>
              <a
                href={mailtoStartProject()}
                className="mt-5 inline-block text-sm text-accent hover:brightness-110"
              >
                {SITE.ctaLabel} →
              </a>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Write `components/Process.tsx`**

```tsx
import { STEPS } from "@/content/process";
import { Reveal } from "./Reveal";

export function Process() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-20">
      <Reveal>
        <p className="mb-3 text-xs uppercase tracking-[0.18em] text-foreground-muted">
          Process
        </p>
        <h2 className="text-balance font-[family-name:var(--font-display)] text-3xl font-semibold sm:text-4xl">
          How working with us goes
        </h2>
      </Reveal>
      <ol className="mt-10 grid gap-6 sm:grid-cols-4">
        {STEPS.map((step, i) => (
          <Reveal key={step.n} delay={i * 0.06}>
            <li className="list-none">
              <span className="font-[family-name:var(--font-display)] text-sm tabular-nums text-accent">
                0{step.n}
              </span>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-lg font-medium">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-pretty text-foreground-muted">
                {step.detail}
              </p>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
```

- [ ] **Step 3: Write failing test `components/Services.test.tsx`**

```tsx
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
```

- [ ] **Step 4: Run — verify pass**

Run: `npm run test -- Services`
Expected: passing.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: Services and Process sections"
```

---

## Task 6: Work grid and demo detail page

**Files:**
- Create: `components/Work.tsx`, `app/work/[slug]/page.tsx`
- Test: `components/Work.test.tsx`

**Interfaces:**
- Consumes: `DEMOS`, `getDemo`, `Card`, `Reveal`, `Button`, `SITE`, `mailtoStartProject`, `whatsappHref`.
- Produces: `<Work />` (renders `id="work"`); static route `/work/[slug]` with `generateStaticParams`.

- [ ] **Step 1: Write `components/Work.tsx`**

```tsx
import Image from "next/image";
import Link from "next/link";
import { DEMOS } from "@/content/demos";
import { Card } from "./ui/Card";
import { Reveal } from "./Reveal";

export function Work() {
  return (
    <section id="work" className="mx-auto max-w-5xl px-4 py-20">
      <Reveal>
        <p className="mb-3 text-xs uppercase tracking-[0.18em] text-foreground-muted">
          Work
        </p>
        <h2 className="text-balance font-[family-name:var(--font-display)] text-3xl font-semibold sm:text-4xl">
          Selected builds
        </h2>
        <p className="mt-3 text-foreground-muted">
          Demo builds that show how we work — client projects coming soon.
        </p>
      </Reveal>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {DEMOS.map((d, i) => (
          <Reveal key={d.slug} delay={i * 0.06}>
            <Link href={`/work/${d.slug}`} className="group block">
              <Card className="h-full transition-transform duration-200 ease-out group-active:scale-[0.99]">
                <div className="overflow-hidden rounded-xl">
                  <Image
                    src={d.images[0]}
                    alt={d.title}
                    width={800}
                    height={450}
                    className="aspect-video w-full object-cover outline outline-1 -outline-offset-1 outline-white/10"
                  />
                </div>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-lg font-medium">
                  {d.title}
                </h3>
                <p className="mt-2 text-sm text-foreground-muted">{d.summary}</p>
                <span className="mt-4 inline-block text-sm text-accent">View →</span>
              </Card>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Write `app/work/[slug]/page.tsx`**

```tsx
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DEMOS, getDemo } from "@/content/demos";
import { SITE } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { mailtoStartProject, whatsappHref } from "@/lib/links";

export function generateStaticParams() {
  return DEMOS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const demo = getDemo(slug);
  if (!demo) return { title: "Not found — Alchivon" };
  return { title: `${demo.title} — Alchivon`, description: demo.summary };
}

export default async function DemoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const demo = getDemo(slug);
  if (!demo) notFound();

  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <Link href="/#work" className="text-sm text-foreground-muted hover:text-foreground">
        ← Back to work
      </Link>
      <h1 className="mt-6 font-[family-name:var(--font-display)] text-3xl font-semibold sm:text-4xl">
        {demo.title}
      </h1>
      <p className="mt-3 text-lg text-foreground-muted">{demo.summary}</p>

      <div className="mt-8 space-y-4">
        {demo.images.map((src) => (
          <Image
            key={src}
            src={src}
            alt={demo.title}
            width={1200}
            height={675}
            className="w-full rounded-2xl object-cover outline outline-1 -outline-offset-1 outline-white/10"
          />
        ))}
      </div>

      <h2 className="mt-10 font-[family-name:var(--font-display)] text-xl font-medium">
        What this demonstrates
      </h2>
      <p className="mt-3 text-pretty text-foreground-muted">{demo.demonstrates}</p>

      <h2 className="mt-8 font-[family-name:var(--font-display)] text-xl font-medium">Stack</h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {demo.stack.map((t) => (
          <li key={t} className="rounded-lg bg-surface px-3 py-1 text-sm text-foreground-muted">
            {t}
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-wrap gap-3">
        <Button href={demo.liveUrl}>View live →</Button>
      </div>

      <div className="mt-16 rounded-2xl bg-surface p-8">
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold">
          Want something like this?
        </h2>
        <p className="mt-2 text-foreground-muted">Email us and we’ll reply fast.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button href={mailtoStartProject()}>{SITE.ctaLabel}</Button>
          <Button href={whatsappHref()} variant="ghost">
            Chat on WhatsApp
          </Button>
        </div>
      </div>
    </main>
  );
}
```

- [ ] **Step 3: Write failing test `components/Work.test.tsx`**

```tsx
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
```
Note: if `next/image` throws in jsdom, add to `vitest.setup.ts`: `vi.mock("next/image", () => ({ default: (p: any) => <img {...p} /> }));`

- [ ] **Step 4: Run — verify pass**

Run: `npm run test -- Work`
Expected: passing.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: Work grid and demo detail page"
```

---

## Task 7: GameTeaser, Contact, Footer

**Files:**
- Create: `components/GameTeaser.tsx`, `components/Contact.tsx`, `components/Footer.tsx`
- Test: `components/Contact.test.tsx`

**Interfaces:**
- Consumes: `SITE`, `Button`, `Reveal`, `mailtoStartProject`, `whatsappHref`.
- Produces: `<GameTeaser />`, `<Contact />` (renders `id="contact"`), `<Footer />`. `Contact` is a client component (copy-to-clipboard).

- [ ] **Step 1: Write `components/GameTeaser.tsx`**

```tsx
import Link from "next/link";
import { Reveal } from "./Reveal";

export function GameTeaser() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-20">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-surface p-10 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-48 w-48 rounded-full bg-accent/20 blur-3xl"
          />
          <p className="relative text-xs uppercase tracking-[0.24em] text-accent">
            In the lab
          </p>
          <h2 className="relative mt-4 text-balance font-[family-name:var(--font-display)] text-3xl font-semibold sm:text-4xl">
            We’re also building something of our own.
          </h2>
          <p className="relative mx-auto mt-4 max-w-md text-pretty text-foreground-muted">
            An unannounced game is in development. No name yet — just work.
          </p>
          <Link
            href="/game"
            className="relative mt-6 inline-block text-sm text-accent hover:brightness-110"
          >
            Follow along →
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
```
Note: the single blur halo here is the one sanctioned glow/delight moment per the spec — do not add glow elsewhere.

- [ ] **Step 2: Write `components/Contact.tsx`**

```tsx
"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { SITE } from "@/content/site";
import { Button } from "./ui/Button";
import { mailtoStartProject, whatsappHref } from "@/lib/links";

export function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard blocked — the mailto button still works
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-5xl px-4 py-24">
      <h2 className="text-balance font-[family-name:var(--font-display)] text-3xl font-semibold sm:text-5xl">
        Let’s build the thing you need.
      </h2>
      <p className="mt-4 max-w-lg text-pretty text-foreground-muted">
        Email is the fastest way to reach us. Tell us what you’re making and we’ll
        reply with next steps.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Button href={mailtoStartProject()}>{SITE.ctaLabel}</Button>
        <button
          onClick={copyEmail}
          className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm text-foreground-muted transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {copied ? <Check size={15} /> : <Copy size={15} />}
          {copied ? "Copied" : SITE.email}
        </button>
      </div>

      <div className="mt-6 text-sm text-foreground-muted">
        <a href={whatsappHref()} className="text-accent hover:brightness-110">
          Chat on WhatsApp
        </a>
        <span className="mx-2">·</span>
        <span className="tabular-nums">{SITE.phones.join("  /  ")}</span>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Write `components/Footer.tsx`**

```tsx
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-8 text-sm text-foreground-muted">
        <Logo withWordmark />
        <span className="tabular-nums">© {new Date().getFullYear()} Alchivon</span>
      </div>
    </footer>
  );
}
```

- [ ] **Step 4: Write failing test `components/Contact.test.tsx`**

```tsx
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
```

- [ ] **Step 5: Run — verify pass**

Run: `npm run test -- Contact`
Expected: passing.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: GameTeaser, Contact, Footer"
```

---

## Task 8: Assemble homepage, game page, 404

**Files:**
- Modify: `app/page.tsx`
- Create: `app/game/page.tsx`, `app/not-found.tsx`
- Test: manual build + visual QA

**Interfaces:**
- Consumes: every section component from Tasks 4–7, `Nav`, `Footer`.

- [ ] **Step 1: Write final `app/page.tsx`**

```tsx
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Work } from "@/components/Work";
import { Process } from "@/components/Process";
import { GameTeaser } from "@/components/GameTeaser";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <Work />
        <Process />
        <GameTeaser />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
```

- [ ] **Step 2: Write `app/game/page.tsx`**

```tsx
import Link from "next/link";
import type { Metadata } from "next";
import { SITE } from "@/content/site";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "The lab — Alchivon",
  description: "An unannounced game, in development at Alchivon.",
};

export default function GamePage() {
  const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(
    "Game updates — Alchivon"
  )}`;
  return (
    <main className="mx-auto max-w-3xl px-4 py-24">
      <Link href="/" className="text-sm text-foreground-muted hover:text-foreground">
        ← Back home
      </Link>
      <p className="mt-8 text-xs uppercase tracking-[0.24em] text-accent">In the lab</p>
      <h1 className="mt-4 text-balance font-[family-name:var(--font-display)] text-4xl font-semibold sm:text-5xl">
        An unannounced project.
      </h1>
      <p className="mt-6 max-w-xl text-pretty text-lg text-foreground-muted">
        Alongside client work, Alchivon is building a game. We’re keeping the details
        quiet until it’s worth showing. If you want to hear first when it’s real, tell
        us — no list, no spam, just an email when there’s something to see.
      </p>
      <div className="mt-8">
        <Button href={mailto}>Get updates</Button>
      </div>
    </main>
  );
}
```

- [ ] **Step 3: Write `app/not-found.tsx`**

```tsx
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-start justify-center px-4">
      <p className="text-xs uppercase tracking-[0.24em] text-accent">404</p>
      <h1 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-semibold">
        Nothing here.
      </h1>
      <Link href="/" className="mt-6 text-accent hover:brightness-110">
        ← Back home
      </Link>
    </main>
  );
}
```

- [ ] **Step 4: Build and run the full test suite**

Run: `npm run test && npm run build`
Expected: all tests pass; static export succeeds; `/`, `/game`, `/work/demo-storefront`, `/work/demo-dashboard`, and `/404` all emitted to `out/`.

- [ ] **Step 5: Visual QA in the browser**

Run: `npm run dev` and open `http://localhost:3000`. Check against the Interface Taste QA ritual:
- Nav anchors jump instantly (no animation) to Work/Services/Contact.
- Section content fades up once on scroll-in; toggle OS "reduce motion" and confirm it appears with no transform.
- `Start a project` opens the mail client with the prefilled subject.
- `Chat on WhatsApp` opens `wa.me/2348086048944`.
- Copy-email button copies and shows "Copied".
- Logo reads clearly at nav size; if the full lockup looks cramped, replace `public/logo.jpg` with a cropped monogram (no code change).
- Mobile (DevTools 375px): single column, tap targets ≥44px, no horizontal scroll.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: assemble homepage, add game page and 404"
```

---

## Task 9: SEO, sitemap, robots, and deploy config

**Files:**
- Create: `app/sitemap.ts`, `app/robots.ts`, `vercel.json` (optional)
- Modify: none

**Interfaces:**
- Consumes: `DEMOS`.

- [ ] **Step 1: Write `app/sitemap.ts`**

```ts
import type { MetadataRoute } from "next";
import { DEMOS } from "@/content/demos";

const BASE = "https://alchivon.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/game"].map((p) => ({
    url: `${BASE}${p}`,
    lastModified: new Date(),
  }));
  const demos = DEMOS.map((d) => ({
    url: `${BASE}/work/${d.slug}`,
    lastModified: new Date(),
  }));
  return [...routes, ...demos];
}
```

- [ ] **Step 2: Write `app/robots.ts`**

```ts
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://alchivon.com/sitemap.xml",
  };
}
```

- [ ] **Step 3: Build and confirm SEO files emit**

Run: `npm run build`
Expected: `out/sitemap.xml` and `out/robots.txt` present.

- [ ] **Step 4: Add README deploy note**

Append to `README.md`:
```markdown
## Deploy
Static export (`output: "export"`). Build with `npm run build`; deploy the `out/`
folder to Vercel (framework preset: Next.js) or any static host. Set the real
domain in `app/layout.tsx` metadataBase, `app/sitemap.ts`, and `app/robots.ts`
before launch. Confirm the WhatsApp country code (+234) is correct.
```

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: sitemap, robots, deploy notes"
```

---

## Self-Review

**Spec coverage:**
- One-page structure + `/work/[slug]` + `/game` + 404 → Tasks 6, 8. ✓
- Six homepage sections (Hero, Services, Work, Process, GameTeaser, Contact) → Tasks 4–8. ✓
- Contact: email copy button + WhatsApp + numbers → Task 7. ✓
- Content in typed files, add-a-demo-by-adding-a-file → Task 2. ✓
- calm-density visuals, one cyan accent, no-glow except logo + one teaser moment → Tasks 1,3,7 (glow isolated to GameTeaser + logo). ✓
- Tagline, exact CTA label, exact contact constants → Global Constraints + Task 2. ✓
- Motion restrained, reduced-motion honored, instant nav → Tasks 1 (MotionConfig), 3 (Reveal), 8 QA. ✓
- Static, no backend; email signup is mailto only → Tasks 1, 8. ✓
- SEO metadata, OG, sitemap, robots → Tasks 1, 9. ✓
- Logo asset copied and used → Tasks 1, 3. ✓

**Placeholder scan:** No TBD/TODO; every code step contains full code. Demo entries are intentional placeholders the owner replaces (documented). ✓

**Type consistency:** `Demo`, `getDemo`, `SITE`, `SERVICES`, `STEPS`, `mailtoStartProject`, `whatsappHref` names are identical across all tasks that use them. ✓

**Known follow-ups (not blockers):** real demo screenshots + live URLs replace placeholders; confirm +234; set real domain before launch; optionally crop logo to monogram for nav.
