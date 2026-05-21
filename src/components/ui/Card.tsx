import { cn } from "@/lib/utils";

type Accent = "fire" | "water" | "neutral" | "gradient" | "none";

interface CardProps {
  accent?: Accent;
  className?: string;
  children: React.ReactNode;
  as?: "div" | "article" | "li";
  interactive?: boolean;
}

const accentStyles: Record<Accent, string> = {
  fire: "border-l-4 border-l-fire-500 bg-fire-500/[0.04]",
  water: "border-l-4 border-l-water-600 bg-water-600/[0.04]",
  neutral: "border-l-4 border-l-bone bg-white",
  gradient:
    "border-l-4 border-l-transparent [border-image:linear-gradient(180deg,#FF6B1A_0%,#1E90FF_100%)_1] bg-white",
  none: "bg-white",
};

export function Card({
  accent = "none",
  className,
  children,
  as: As = "div",
  interactive = false,
}: CardProps) {
  return (
    <As
      className={cn(
        "rounded-2xl p-6 md:p-8 shadow-sm ring-1 ring-bone/60 transition-all duration-200",
        accentStyles[accent],
        interactive &&
          "hover:-translate-y-1 hover:shadow-lg hover:ring-bone cursor-pointer",
        className,
      )}
    >
      {children}
    </As>
  );
}
