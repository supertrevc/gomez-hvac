import Image from "next/image";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FireWaterDivider } from "@/components/ui/FireWaterDivider";
import { BUSINESS } from "@/lib/constants";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-screen flex-col overflow-hidden bg-ink"
    >
      {/* Decorative radial glows — fire on right, water on left */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute -right-32 -top-32 h-[640px] w-[640px] rounded-full opacity-90"
          style={{
            background:
              "radial-gradient(circle, rgba(255,107,26,0.28) 0%, rgba(255,107,26,0.06) 45%, transparent 70%)",
          }}
        />
        <div
          className="absolute -left-32 -bottom-32 h-[640px] w-[640px] rounded-full opacity-90"
          style={{
            background:
              "radial-gradient(circle, rgba(30,144,255,0.22) 0%, rgba(30,144,255,0.05) 45%, transparent 70%)",
          }}
        />
      </div>

      {/* Decorative particles — fire embers right, water droplets left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 hidden overflow-hidden md:block"
      >
        {Array.from({ length: 10 }).map((_, i) => (
          <span
            key={`e${i}`}
            className="ember animate-ember-rise"
            style={{
              left: `${58 + ((i * 4.2) % 40)}%`,
              animationDelay: `${(i * 1.1) % 9}s`,
              animationDuration: `${9 + (i % 3)}s`,
            }}
          />
        ))}
        {Array.from({ length: 10 }).map((_, i) => (
          <span
            key={`d${i}`}
            className="droplet animate-droplet-fall"
            style={{
              left: `${2 + ((i * 4.2) % 40)}%`,
              animationDelay: `${(i * 0.9) % 7}s`,
              animationDuration: `${7 + (i % 3)}s`,
            }}
          />
        ))}
      </div>

      <div className="container-tight relative grid flex-1 items-center gap-8 py-12 md:grid-cols-[260px_1fr] md:gap-16 md:py-16">
        {/* Left column: logo (desktop only) */}
        <div className="relative hidden h-[260px] w-[260px] md:block">
          <Image
            src="/logo.png"
            alt="Insane Air AZ — fire and water yin-yang logo"
            fill
            priority
            sizes="260px"
            className="object-contain"
          />
        </div>

        {/* Right column: text content */}
        <div className="flex flex-col gap-6">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-fire-yellow md:text-sm">
            Phoenix Metro HVAC &amp; Refrigeration — Family-Owned Since {BUSINESS.founded}
          </p>

          <h1 className="max-w-4xl text-balance font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-white md:text-6xl lg:text-7xl">
            When the Valley hits 115°, we&apos;re the{" "}
            <span className="text-fire-500">call</span> you make.
          </h1>

          <p className="max-w-2xl text-pretty text-lg leading-relaxed text-on-dark-2 md:text-xl">
            Family-owned, NATE-certified HVAC and commercial refrigeration built for the
            Arizona climate. Honest diagnostics, commercial-grade parts, and a{" "}
            {BUSINESS.warrantyYears}-year warranty on every install.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button href="/#contact" variant="fire" size="xl">
              Get a Free Estimate →
            </Button>
            <Button
              href={`tel:${BUSINESS.phoneRaw}`}
              variant="water-outline-dark"
              size="xl"
              aria-label={`Call Insane Air AZ at ${BUSINESS.phone}`}
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              Call {BUSINESS.phone}
            </Button>
          </div>

          <p className="text-xs text-on-dark-2 md:text-sm">
            NATE Certified · Licensed &amp; Bonded · {BUSINESS.warrantyYears}-Year
            Warranty · Top 1% on BuildZoom
          </p>
        </div>
      </div>

      {/* Transition divider between dark hero and light body */}
      <FireWaterDivider />
    </section>
  );
}
