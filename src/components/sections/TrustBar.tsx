import { ShieldCheck, BadgeCheck, Trophy, Star, Users } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface Badge {
  icon: typeof ShieldCheck;
  color: string;
  label: string;
  sublabel?: string;
}

export function TrustBar() {
  const badges: Badge[] = [
    { icon: ShieldCheck, color: "text-fire-600", label: "NATE Certified" },
    {
      icon: BadgeCheck,
      color: "text-water-600",
      label: "AZ ROC Licensed",
      sublabel: `#${BUSINESS.licenses.rocDual} · #${BUSINESS.licenses.rocCommercial} · #${BUSINESS.licenses.rocResidential}`,
    },
    { icon: Trophy, color: "text-fire-600", label: "Top 1% BuildZoom" },
    { icon: Star, color: "text-water-600", label: "5★ Yelp Rated" },
    {
      icon: Users,
      color: "text-fire-600",
      label: `Family-Owned Since ${BUSINESS.founded}`,
    },
  ];

  return (
    <section
      aria-label="Trust indicators"
      className="border-y border-bone bg-cream py-6 md:py-8"
    >
      <div className="container-tight">
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-5 md:gap-x-10">
          {badges.map((b) => {
            const Icon = b.icon;
            return (
              <li
                key={b.label}
                className="flex items-center gap-2.5 text-center text-sm md:text-left"
              >
                <Icon className={cn("h-5 w-5 shrink-0", b.color)} aria-hidden="true" />
                <span className="flex flex-col leading-tight">
                  <span className="font-semibold text-ink">{b.label}</span>
                  {b.sublabel && (
                    <span className="text-xs text-muted">{b.sublabel}</span>
                  )}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
