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
  /**
   * Skip the dark circular "spotlight" frame around the image.
   * Use when the source logo already has its own black background
   * (avoids a double-ring effect at small sizes like the header).
   */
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
 * Insane Air AZ logo. The image file (`/logo.png`) is a tight square crop
 * of the fire/water disk on its own black background. By default we render
 * it inside a soft circular spotlight with a faint fire+water shadow.
 * Pass `bare` to omit the spotlight for small inline uses like the header.
 */
export function Logo({
  size = "md",
  showWordmark = false,
  wordmarkClassName,
  withLink = false,
  className,
  priority = false,
  bare = false,
}: LogoProps) {
  const { box, px } = sizeMap[size];

  const image = (
    <Image
      src="/logo.png"
      alt={showWordmark ? "" : "Insane Air AZ — fire and water yin-yang logo"}
      width={px * 2}
      height={px * 2}
      priority={priority}
      sizes={`${px}px`}
      className={cn("h-full w-full", bare ? "object-contain" : "object-cover object-center")}
    />
  );

  const inner = (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span
        className={cn(
          "relative inline-flex shrink-0 aspect-square items-center justify-center overflow-hidden rounded-full",
          !bare &&
            "bg-ink ring-1 ring-ink/40 shadow-[0_8px_30px_-10px_rgba(255,107,26,0.35),0_8px_30px_-10px_rgba(30,144,255,0.25)]",
          box,
        )}
        aria-hidden={showWordmark ? "true" : undefined}
      >
        {image}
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
