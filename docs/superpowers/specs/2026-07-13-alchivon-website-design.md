# Alchivon Website — Design Spec

**Date:** 2026-07-13
**Status:** Approved by owner (sections approved individually during brainstorming)

## What Alchivon is

Alchivon is a multi-venture company. Its first own product is a game (in development,
unannounced). It funds that work by taking client jobs building websites and apps.

## The site's one job

**Win client work.** Every structural decision serves getting a visitor to email
Alchivon about a project. The game appears only as a teaser that makes the studio
more interesting — never competing for attention with the services pitch.

## Structure (Approach A — one strong page)

```
/              Homepage — the entire sales pitch on one dense page
/work/[demo]   One page per demo build
/game          Teaser page for the unannounced game
404            Custom not-found page in the same style
```

Rationale: Alchivon has no client portfolio yet, so a multi-page site would spread
thin content across empty pages. One excellent page *is* the portfolio piece — the
site itself demonstrates the quality clients would pay for. The structure decomposes
into a classic multi-page agency site later without redesign (each section can
graduate into a page when real content exists).

## Homepage sections (in order)

1. **Hero** — Alchivon logo (AC monogram) top-left; nav is anchor links only (Work,
   Services, Contact). One headline about building websites and apps that work, one
   quiet subline, primary CTA **"Start a project"** (mailto link). The brand tagline
   **"Innovate • Build • Elevate"** appears as a tracked-out caption. Pure typography,
   no stock imagery.
2. **Services** — 3–4 dense cards: Websites, Web apps, Mobile apps, Ongoing support.
   Two sentences each (what we build, what the client gets). Each card ends with the
   same "Start a project" link.
3. **Work (demos)** — grid of demo builds: screenshot, one-line description,
   "View live →". Framed honestly: a short line such as *"Selected builds — client
   work coming soon."* Each item links to `/work/[demo]`. Grid supports 1–6 items.
4. **Process** — four steps in one dense row: Talk → Scope → Build → Launch. One
   sentence each. Substitutes for testimonials by showing an organized way of working.
5. **Game teaser** — one restrained band: *"We're also building something of our
   own."* + one line + "Follow along →" to `/game`. Deliberately small.
6. **Contact** — email shown as a real address with a copy button (primary);
   "Chat on WhatsApp" link (secondary); both phone numbers listed as text.
   Footer: wordmark + year only.

## Support pages

**`/work/[demo]`** — title + one-line summary; 1–2 large screenshots; short
"what this demonstrates" paragraph; the stack used; "View live →" button; ends with
the same contact block so the page can close a deal on its own.

**`/game`** — presented as an unannounced project: no title revealed, one paragraph
about what's being made, and a "Get updates" mailto link. No backend, no signup
database in v1. Page grows when real material (art, trailer, devlog) exists;
structure doesn't change.

**404** — "Nothing here. ← Back home" in the same style.

## Brand assets

- Logo supplied by owner: `C:\Users\Hp\Documents\ALCHIVON\IMG-20260713-WA0014.jpg`
  (AC monogram + "ALCHIVON" wordmark + "Innovate • Build • Elevate" tagline, cyan-on-
  black). To be copied into `public/` during implementation; ideally traced to SVG
  for crisp scaling, otherwise used as a high-res PNG with transparent background.
- Tagline: **Innovate • Build • Elevate**
- Wordmark style: wide letter-spaced geometric sans (match with a similar web font,
  e.g. a geometric display face, since the exact logo font may not be licensed).

## Content model

- All site copy and demo entries live in plain content files (one TypeScript/Markdown
  file per demo under `content/`), so text edits and new demos never require
  component changes.
- v1 ships with 2 placeholder demo entries that the owner replaces with real demo
  builds (screenshots + live URLs) as they are uploaded.

## Contact facts (v1 constants)

- Email (primary CTA): `baloalamin27@gmail.com`
- WhatsApp button: `https://wa.me/2348086048944`
- Numbers displayed in contact section: `0808 604 8944` and `0907 218 0305`
- Country code assumed **+234 (Nigeria)** — confirm before launch.

## Visual design

Follows the owner-supplied **Interface Taste** design system, **calm-density
profile** (Layer 0 physics + calm-density Layer 1). Key applications:

- **Pure/near-black background** matching the logo (not zinc-gray), OKLCH-defined
  palette, **one accent color: electric cyan-blue** taken from the logo
  (≈ `oklch(0.72 0.15 230)`, shades derived by moving L only).
- **Brand exception to the calm-density no-glow rule:** the logo mark carries its own
  cyan glow — that is the brand's single identity flourish and is allowed. UI chrome
  (buttons, cards, borders) stays glow-free per calm-density; glow lives only in the
  logo and, at most, the one game-teaser delight moment.
- Shadows-as-edges (inset top highlight on dark surfaces), never border utilities.
- Concentric border radii (`outer = inner + padding`) everywhere elements nest.
- Typography-first: `text-balance` titles, `text-pretty` body, `tabular-nums` on
  digits, mono tracked-out caps only for tiny section labels (WORK, SERVICES).
- No decorative gradients, glows, stock imagery, or illustration filler.

## Motion

- Staggered entry (opacity + small `y` + blur, 80–100ms stagger) on section content
  at first scroll-in only.
- Spring hover/press states on cards and buttons (`active:scale-[0.97]`).
- Nav and anchor jumps are instant (rule-2 surfaces — no entry animation).
- Delight budget spent in exactly one place: a subtle treatment in the game teaser
  band (the rare/curiosity moment).
- `prefers-reduced-motion` honored globally via `MotionConfig reducedMotion="user"`.

## Tech

- Next.js (App Router, TypeScript), Tailwind v4, `motion/react` (LazyMotion + `m.`),
  `lucide-react`.
- Fully static output; no server code, no database. Deploys free on Vercel.
- SEO: metadata per page, OpenGraph image, sitemap.xml, robots.txt — the site must
  rank #1 for "Alchivon".

## Testing / QA

- `next build` passes clean; all internal and demo links checked.
- Mobile: single column, `px-4`, 44×44px touch targets, sticky blur header.
- Motion QA per Interface Taste ritual: interruption test, reduced-motion test.
- Lighthouse: 90+ on all categories for the homepage.

## Out of scope for v1

- Blog/devlog, CMS, contact form backend, email signup backend, analytics,
  client testimonials, multi-page agency structure, game branding/title reveal.
