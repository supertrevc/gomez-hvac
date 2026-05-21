import { Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { FireWaterDivider } from "@/components/ui/FireWaterDivider";
import { BUSINESS } from "@/lib/constants";

export function FinalCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-ink">
      <FireWaterDivider />

      {/* Radial fire+water gradient overlay */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute left-1/2 top-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-80"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(255,107,26,0.22) 0%, rgba(30,144,255,0.14) 45%, transparent 70%)",
          }}
        />
      </div>

      <div className="container-tight relative py-24 text-center md:py-32">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-balance font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white md:text-6xl">
            Hot house? <span className="text-fire-500">Broken freezer?</span> Call now.
          </h2>
        </Reveal>
        <Reveal delay={0.06}>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-on-dark-2 md:text-xl">
            Family-owned, NATE-certified, {BUSINESS.warrantyYears}-year warranty.
            Phoenix metro since {BUSINESS.founded}.
          </p>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              href={`tel:${BUSINESS.phoneRaw}`}
              variant="fire"
              size="xl"
              pulse
              aria-label={`Call Insane Air AZ at ${BUSINESS.phone}`}
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              Call {BUSINESS.phone}
            </Button>
            <Button href="/contact" variant="water-outline-dark" size="xl">
              Request a Quote Online
            </Button>
          </div>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mt-10 text-xs text-on-dark-2 md:text-sm">
            Available 6 days a week · Emergency service for existing customers
          </p>
        </Reveal>
      </div>
    </section>
  );
}
