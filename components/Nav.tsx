import { SITE } from "@/content/site";
import { Logo } from "./Logo";
import { Button } from "./ui/Button";
import { mailtoStartProject } from "@/lib/links";

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-background/70 backdrop-blur-md">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <a href="#top" aria-label="Alchivon home">
          <Logo withWordmark />
        </a>
        <div className="flex items-center gap-6">
          <ul className="hidden items-center gap-6 text-sm text-foreground-muted sm:flex">
            {SITE.nav.map((item) => (
              <li key={item.href}>
                <a className="transition-colors hover:text-foreground" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <Button href={mailtoStartProject()} className="hidden sm:inline-flex">
            {SITE.ctaLabel}
          </Button>
        </div>
      </nav>
    </header>
  );
}
