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
