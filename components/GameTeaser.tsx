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
            We're also building something of our own.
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
