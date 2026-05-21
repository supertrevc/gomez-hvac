import { type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  /** Kept for API compatibility — no longer used. */
  delay?: number;
  /** Kept for API compatibility — no longer used. */
  duration?: number;
  className?: string;
  as?: "div" | "section" | "article" | "ul" | "li";
}

/**
 * Pass-through wrapper. Previously animated content in via Framer Motion's
 * `whileInView`, but that left ~33 elements stuck at opacity:0 on first paint
 * when the IntersectionObserver failed to fire. Visibility > fancy fade.
 *
 * If you want to re-introduce a fade-in later, do it with a pure CSS
 * animation that ends at opacity:1 with no JS dependency — that way a
 * scripting failure can't hide the page.
 */
export function Reveal({ children, className, as: As = "div" }: RevealProps) {
  return <As className={className}>{children}</As>;
}
