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
