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
                Central-Texas-built.
              </span>
            </h2>
            <p className="mt-4 font-display text-lg italic text-graphite md:text-xl">
              Fire and ice. We master both.
            </p>
            <FireWaterDivider className="mt-6 max-w-[140px]" thickness={2} />
          </div>

          <div className="space-y-5 text-pretty text-base leading-relaxed text-graphite md:text-lg lg:col-span-7">
            <p>
              Gomez Heating &amp; Air Conditioning is a family business based in
              Niederwald, owned and operated by {BUSINESS.owner} and his sons. With
              {" "}{BUSINESS.experience} of HVAC experience, we do this work the way it
              should be done — honest diagnostics and equipment built for our climate,
              not a one-size-fits-all sales pitch.
            </p>
            <p>
              The phone goes to a person, not a call center. {BUSINESS.owner} stays
              involved on the job, keeps you informed start to finish, and prices it
              fair. That&apos;s the part our customers keep writing reviews about.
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
