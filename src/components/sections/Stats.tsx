import { Reveal } from "@/components/ui/Reveal";
import { STATS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Stats() {
  return (
    <section className="relative isolate overflow-hidden bg-ink py-20 md:py-24">
      {/* Subtle radial accents */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute -left-20 top-1/2 h-[400px] w-[400px] -translate-y-1/2 rounded-full opacity-70"
          style={{
            background:
              "radial-gradient(circle, rgba(30,144,255,0.18) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute -right-20 top-1/2 h-[400px] w-[400px] -translate-y-1/2 rounded-full opacity-70"
          style={{
            background:
              "radial-gradient(circle, rgba(255,107,26,0.18) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="container-tight">
        <ul className="grid grid-cols-2 gap-10 md:grid-cols-4 md:gap-6">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.06} as="li">
              <div className="text-center">
                <div
                  className={cn(
                    "font-display text-5xl font-extrabold leading-none tracking-tight md:text-6xl",
                    stat.color === "fire" ? "text-fire-500" : "text-water-500",
                  )}
                >
                  {stat.value}
                </div>
                <div className="mt-3 text-sm leading-snug text-on-dark-2 md:text-base">
                  {stat.label}
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
