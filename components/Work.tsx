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
            <Link
              href={`/work/${d.slug}`}
              className="group block rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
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
