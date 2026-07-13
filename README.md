# Alchivon

Marketing site for Alchivon, built with Next.js (App Router) and exported as
static HTML. Styling is Tailwind CSS v4 with Space Grotesk (display) and
Inter (body) from `next/font/google`.

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site. The
app auto-updates as you edit files under `app/` and `components/`.

## Testing

```bash
npm run test
```

Runs the Vitest suite (jsdom + Testing Library) once. Use `npm run test:watch`
for a watch-mode run while developing.

## Building

```bash
npm run build
```

Produces a static export (`output: "export"`) in `out/`. This is the
directory to deploy.

## Deploy

Static export (`output: "export"`). Build with `npm run build`; deploy the `out/`
folder to Vercel (framework preset: Next.js) or any static host. Set the real
domain in `app/layout.tsx` metadataBase, `app/sitemap.ts`, and `app/robots.ts`
before launch. Confirm the WhatsApp country code (+234) is correct.
