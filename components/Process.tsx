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
