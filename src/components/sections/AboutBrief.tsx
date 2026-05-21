import { FireWaterDivider } from "@/components/ui/FireWaterDivider";
import { BUSINESS } from "@/lib/constants";

/**
 * Condensed About section for the single-page homepage. The full story
 * lives at /about; this is the 30-second version that lives between
 * Testimonials and ServiceArea.
 */
export function AboutBrief() {
  return (
    <section id="about" className="bg-white py-20 md:py-28">
      <div className="container-tight">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:col-span-5">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-fire-700 md:text-sm">
              About us
            </p>
            <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
              Family-owned.{" "}
              <span className="bg-fire-water-gradient bg-clip-text text-transparent">
                Phoenix-built.
              </span>
            </h2>
            <p className="mt-4 font-display text-lg italic text-graphite md:text-xl">
              Fire and ice. We master both.
            </p>
            <FireWaterDivider className="mt-6 max-w-[140px]" thickness={2} />
          </div>

          <div className="space-y-5 text-pretty text-base leading-relaxed text-graphite md:text-lg lg:col-span-7">
            <p>
              {BUSINESS.owner} spent years under bigger HVAC outfits watching customers
              get sold equipment they didn&apos;t need and quoted repairs that should
              have been warranty calls. In {BUSINESS.founded} he started Insane Air AZ
              to do it the way he&apos;d want it done at his own house.
            </p>
            <p>
              We&apos;re still family-owned and operated. Adam still pulls wrenches.
              The phone goes to a person, not a call center. And every install we touch
              carries a {BUSINESS.warrantyYears}-year warranty on parts and workmanship —
              because if we&apos;re not willing to stand behind our work for three
              years, we shouldn&apos;t be doing it.
            </p>
            <p>
              Outside the truck, we treat your home like our own — shoe covers on, mess
              cleaned up, garbage taken out on the way out. The little stuff matters.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
