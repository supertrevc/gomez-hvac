import { Phone, Search, FileText, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const steps = [
  {
    icon: Phone,
    title: "Call or request a quote",
    body: "We answer the phone — usually same day, often same hour. No automated runaround.",
    color: "fire",
  },
  {
    icon: Search,
    title: "Honest diagnostic on-site",
    body: "We tell you what's actually wrong. No invented problems, no upsells you don't need.",
    color: "fire-yellow",
  },
  {
    icon: FileText,
    title: "Clear quote, fast scheduling",
    body: "You see the price before we touch a wrench. Most repairs done same-visit.",
    color: "water-light",
  },
  {
    icon: ShieldCheck,
    title: "3-year warranty",
    body: "Parts and workmanship. If something we installed fails, we come back and make it right.",
    color: "water",
  },
] as const;

const ringColors: Record<(typeof steps)[number]["color"], string> = {
  fire: "bg-fire-500 text-white shadow-fire-glow",
  "fire-yellow": "bg-fire-yellow text-ink shadow-md",
  "water-light": "bg-water-400 text-white shadow-md",
  water: "bg-water-600 text-white shadow-water-glow",
};

export function HowItWorks() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container-tight">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-water-700 md:text-sm">
              How it works
            </p>
            <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
              From phone call to fix — usually same day.
            </h2>
          </div>
        </Reveal>

        <div className="relative mt-16">
          {/* Connector line — fire to water gradient on desktop */}
          <div
            aria-hidden="true"
            className="absolute left-[10%] right-[10%] top-10 hidden h-[3px] bg-fire-water-gradient md:block"
          />

          <ol className="relative grid grid-cols-1 gap-12 md:grid-cols-4 md:gap-6">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.title} delay={i * 0.08} as="li">
                  <div className="flex flex-col items-center text-center">
                    <div
                      className={cn(
                        "relative z-10 flex h-20 w-20 items-center justify-center rounded-full ring-4 ring-white",
                        ringColors[step.color],
                      )}
                    >
                      <Icon className="h-8 w-8" aria-hidden="true" />
                    </div>
                    <p className="mt-3 text-sm font-semibold uppercase tracking-widest text-muted">
                      Step {i + 1}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-ink md:text-xl">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-graphite">
                      {step.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
