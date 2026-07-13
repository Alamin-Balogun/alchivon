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
