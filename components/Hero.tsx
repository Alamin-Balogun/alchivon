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
