import { X, Flame } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";

const without = [
  "Cheap parts that fail in a triple-digit Central Texas August",
  "Technicians upselling things you don't need",
  "No-show appointments, vague timelines",
  "30-day warranties (or none at all)",
];

const withGomez = [
  "Commercial-grade parts specced for Central Texas heat and humidity",
  "Honest diagnostics — you only pay for what you need",
  "Prompt arrival, real ETAs",
  "Free estimates on installs and ductwork, financing available",
];

export function ProblemSolution() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container-tight">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-fire-700 md:text-sm">
              The Central Texas difference
            </p>
            <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
              Central Texas weather is brutal on systems.{" "}
              <span className="bg-fire-water-gradient bg-clip-text text-transparent">
                We over-build for it.
              </span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-graphite md:text-lg">
              Most contractors install the same equipment they&apos;d sell anywhere.
              We don&apos;t. Our installs are built for triple-digit, humid Augusts and
              the February freezes that knocked out the grid in 2021 — the kind of
              duty cycle that kills underbuilt systems by year three.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-2 md:gap-8">
          <Reveal>
            <Card accent="water" className="h-full">
              <p className="text-xs font-bold uppercase tracking-widest text-water-700">
                Without us
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-ink">
                The usual contractor experience
              </h3>
              <ul className="mt-6 space-y-3.5">
                {without.map((line) => (
                  <li key={line} className="flex items-start gap-3 text-graphite">
                    <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-water-600/15 text-water-700">
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="leading-relaxed">{line}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
          <Reveal delay={0.08}>
            <Card accent="fire" className="h-full">
              <p className="text-xs font-bold uppercase tracking-widest text-fire-700">
                With Gomez Heating &amp; Air
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-ink">
                Built right, the first time
              </h3>
              <ul className="mt-6 space-y-3.5">
                {withGomez.map((line) => (
                  <li key={line} className="flex items-start gap-3 text-graphite">
                    <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-fire-500/15 text-fire-700">
                      <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="leading-relaxed">{line}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
