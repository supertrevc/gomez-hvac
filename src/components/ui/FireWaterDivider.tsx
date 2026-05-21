import { cn } from "@/lib/utils";

interface FireWaterDividerProps {
  className?: string;
  /** Thickness in px. Default 3. */
  thickness?: number;
}

/**
 * Decorative fire-orange → fire-yellow → water-blue gradient line.
 * The signature mark of the design system — used to transition between
 * light and dark sections, and as accent under key headings.
 */
export function FireWaterDivider({ className, thickness = 3 }: FireWaterDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("w-full bg-fire-water-gradient", className)}
      style={{ height: `${thickness}px` }}
    />
  );
}
