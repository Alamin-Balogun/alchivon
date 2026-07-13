import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
};

export function Button({ href, children, variant = "primary", className }: Props) {
  const external = href.startsWith("http") || href.startsWith("mailto");
  const base =
    "inline-flex min-h-11 items-center justify-center rounded-xl px-5 py-3 text-sm font-medium transition-[transform,filter] duration-200 ease-out active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
  const styles =
    variant === "primary"
      ? "bg-accent text-background shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] hover:brightness-110"
      : "text-foreground-muted hover:text-foreground";
  const cls = cn(base, styles, className);

  if (external) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
