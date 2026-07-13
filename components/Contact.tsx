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
        Let's build the thing you need.
      </h2>
      <p className="mt-4 max-w-lg text-pretty text-foreground-muted">
        Email is the fastest way to reach us. Tell us what you're making and we'll
        reply with next steps.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Button href={mailtoStartProject()}>{SITE.ctaLabel}</Button>
        <button
          onClick={copyEmail}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl px-4 py-3 text-sm text-foreground-muted transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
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
