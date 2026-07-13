import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({
  withWordmark = false,
  className,
}: {
  withWordmark?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <Image
        src="/logo.jpg"
        alt="Alchivon"
        width={36}
        height={36}
        className="h-9 w-9 rounded-md object-contain"
        preload={true}
      />
      {withWordmark && (
        <span className="font-[family-name:var(--font-display)] text-lg tracking-[0.2em] uppercase">
          Alchivon
        </span>
      )}
    </span>
  );
}
