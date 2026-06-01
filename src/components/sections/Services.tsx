import Link from "next/link";
import {
  Snowflake,
  Building2,
  Refrigerator,
  Flame,
  Wind,
  Wrench,
  ArrowRight,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SERVICES, type Service } from "@/lib/constants";
import { cn } from "@/lib/utils";

const iconMap = {
  Snowflake,
  Building2,
  Refrigerator,
  Flame,
  Wind,
  Wrench,
};

type IconName = keyof typeof iconMap;

const iconBgByCategory: Record<Service["category"], string> = {
  cooling: "bg-water-600 text-white",
  heating: "bg-fire-500 text-white",
  both: "bg-gradient-to-br from-fire-500 via-fire-yellow to-water-600 text-white",
  neutral: "bg-bone text-graphite",
};

const accentByCategory: Record<Service["category"], string> = {
  cooling: "text-water-700",
  heating: "text-fire-700",
  both: "text-graphite",
  neutral: "text-graphite",
};

export function Services() {
  return (
    <section id="services" className="bg-warm py-20 md:py-28">
      <div className="container-tight">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-fire-700 md:text-sm">
              What we do
            </p>
            <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
              Cooling, heating, and air quality — done right.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-graphite md:text-lg">
              Residential, commercial, and refrigeration service across Central Texas —
              the Kyle, Buda, San Marcos, and South Austin area. Every job backed by
              licensed, insured technicians.
            </p>
          </div>
        </Reveal>

        <ul className="mt-14 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = iconMap[service.icon as IconName] ?? Wrench;
            return (
              <Reveal key={service.slug} delay={i * 0.05} as="li">
                <Link
                  href={`/services#${service.slug}`}
                  className="group flex h-full flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-bone/60 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:ring-bone md:p-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fire-500 focus-visible:ring-offset-2"
                >
                  <div
                    className={cn(
                      "inline-flex h-12 w-12 items-center justify-center rounded-xl shadow-sm",
                      iconBgByCategory[service.category],
                    )}
                    aria-hidden="true"
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-ink">
                    {service.name}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-graphite">
                    {service.short}
                  </p>
                  <span
                    className={cn(
                      "mt-5 inline-flex items-center gap-1.5 text-sm font-semibold transition-all",
                      accentByCategory[service.category],
                      "group-hover:gap-2.5",
                    )}
                  >
                    Learn more
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
