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
    {
      icon: ShieldCheck,
      color: "text-fire-600",
      label: "BBB Accredited",
      sublabel: "A Rating",
    },
    {
      icon: BadgeCheck,
      color: "text-water-600",
      label: "Licensed & Insured",
      sublabel: `TX ${BUSINESS.license}`,
    },
    {
      icon: Trophy,
      color: "text-fire-600",
      label: "HomeAdvisor Top Rated",
      sublabel: "Elite · Screened & Approved",
    },
    { icon: Star, color: "text-water-600", label: `Serving Since ${BUSINESS.foundingYear}` },
    {
      icon: Users,
      color: "text-fire-600",
      label: "Family-Owned & Operated",
    },
  ];

  return (
    <section
      aria-label="Trust indicators"
      className="border-y border-bone bg-cream py-6 md:py-8"
    >
      <div className="container-tight">
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-5 md:gap-x-10">
          {badges.map((b, i) => {
            const Icon = b.icon;
            return (
              <li
                key={i}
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
