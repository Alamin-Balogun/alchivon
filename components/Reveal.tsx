import { cn } from "@/lib/utils";

// Entrance reveal via CSS animation (see `.reveal` in globals.css). CSS-based
// so it always runs and always ends visible — content can never get stuck
// hidden the way a JS/observer-driven animation can if it fails to fire.
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div
      className={cn("reveal", className)}
      style={delay ? { animationDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  );
}
