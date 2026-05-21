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
 * Radial mask that crops the logo PNG to just the inner fire/water disk.
 * Anything outside ~42% radius fades to transparent so the surrounding
 * dark page background (bg-ink in heros) blends in cleanly. Tweak the
 * stop values here if the crop needs adjustment.
 */
export const LOGO_MASK_STYLE = {
  maskImage: "radial-gradient(circle, black 38%, transparent 42%)",
  WebkitMaskImage: "radial-gradient(circle, black 38%, transparent 42%)",
} as const;

/**
 * Insane Air AZ logo. The source PNG includes a black background field;
 * we apply a radial mask to crop tightly to the inner disc and let the
 * page background show through outside the disc.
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
          style={LOGO_MASK_STYLE}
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
