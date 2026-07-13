import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-8 text-sm text-foreground-muted">
        <Logo withWordmark />
        <span className="tabular-nums">© {new Date().getFullYear()} Alchivon</span>
      </div>
    </footer>
  );
}
