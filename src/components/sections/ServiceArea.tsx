import { MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { SERVICE_AREAS, BUSINESS } from "@/lib/constants";

export function ServiceArea() {
  return (
    <section id="service-area" className="bg-white py-20 md:py-28">
      <div className="container-tight">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-water-700 md:text-sm">
              Where we work
            </p>
            <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
              Serving Niederwald and the Central Texas corridor.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-graphite md:text-lg">
              Based in Niederwald, dispatched across Hays and Caldwell counties — from
              Kyle and Buda down to San Marcos and Lockhart, and up into South Austin.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mx-auto mt-12 max-w-5xl">
            <ul className="flex flex-wrap justify-center gap-2.5 md:gap-3">
              {SERVICE_AREAS.map((city) => (
                <li key={city}>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-water-600/30 bg-water-600/[0.06] px-4 py-2 text-sm font-semibold text-water-700">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {city}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-col items-center justify-center gap-2 text-center text-graphite md:flex-row md:gap-3">
            <span>Not sure if you&apos;re in our area?</span>
            <Link
              href={`tel:${BUSINESS.phoneRaw}`}
              className="inline-flex items-center gap-1.5 font-semibold text-fire-700 hover:text-fire-600"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call us at {BUSINESS.phone}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
