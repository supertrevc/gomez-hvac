import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoSize = "sm" | "md" | "lg" | "xl" | "2xl";

interface LogoProps {
  size?: LogoSize;
  showWordmark?: boolean;
  wordmarkClassName?: string;
  withLink?: boolean;
  className?: string;
  priority?: boolean;
  /** Deprecated — kept for API compatibility. Mask now always applied. */
  bare?: boolean;
}

const sizeMap: Record<LogoSize, { box: string; px: number }> = {
  sm: { box: "h-10 w-10", px: 40 },
  md: { box: "h-12 w-12", px: 48 },
  lg: { box: "h-20 w-20", px: 80 },
  xl: { box: "h-32 w-32 md:h-40 md:w-40", px: 160 },
  "2xl": { box: "h-44 w-44 md:h-56 md:w-56", px: 224 },
};

/**
 * Insane Air AZ logo. The source PNG is a clean transparent-background
 * circular image, displayed directly at the requested size.
 */
export function Logo({
  size = "md",
  showWordmark = false,
  wordmarkClassName,
  withLink = false,
  className,
  priority = false,
}: LogoProps) {
  const { box, px } = sizeMap[size];

  const inner = (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span
        className={cn("inline-flex shrink-0", box)}
        aria-hidden={showWordmark ? "true" : undefined}
      >
        <Image
          src="/logo.png"
          alt={
            showWordmark ? "" : "Insane Air AZ — fire and water yin-yang logo"
          }
          width={px * 2}
          height={px * 2}
          priority={priority}
          sizes={`${px}px`}
          className="h-full w-full object-contain"
        />
      </span>
      {showWordmark && (
        <span
          className={cn(
            "font-display text-xl font-extrabold leading-none tracking-tight",
            wordmarkClassName,
          )}
        >
          Insane Air <span className="text-fire-600">AZ</span>
        </span>
      )}
    </span>
  );

  if (withLink) {
    return (
      <Link
        href="/"
        aria-label="Insane Air AZ — home"
        className="inline-flex items-center rounded-md"
      >
        {inner}
      </Link>
    );
  }
  return inner;
}
