import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { FireWaterDivider } from "@/components/ui/FireWaterDivider";
import { BreadcrumbJsonLd } from "@/components/seo/StructuredData";
import { SERVICE_AREAS, BUSINESS } from "@/lib/constants";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Service Area — Central Texas HVAC | South Austin to San Marcos",
  description:
    "Gomez Heating & Air serves Central Texas from our Niederwald base: Buda, Kyle, San Marcos, Austin, Pflugerville, Bastrop, Round Rock, Lockhart, New Braunfels, Dripping Springs, and more.",
  alternates: { canonical: "/service-area" },
};

const cityNotes: Record<string, string> = {
  Niederwald: "Our home base. Fastest response in the area.",
  Buda: "Quick run up I-35 — residential and light commercial.",
  Kyle: "Same-day dispatch across most neighborhoods.",
  "San Marcos": "From the river district to the outlying subdivisions.",
  Pflugerville: "North-side homes and small businesses.",
  Bastrop: "East toward the Colorado River and SH-71.",
  Austin: "South Austin and the surrounding metro.",
  "Round Rock": "North-metro residential service.",
  "Cedar Park": "Northwest metro homes and additions.",
  Georgetown: "North end of the metro — full HVAC service.",
  Dale: "Rural Caldwell County — we still come to you.",
  Manchaca: "South Austin / Manchaca corridor.",
  Lockhart: "Caldwell County seat and surrounding area.",
  "New Braunfels": "South along I-35 toward the Hill Country.",
  "Dripping Springs": "Hill Country homes west of Austin.",
  "Cedar Creek": "Bastrop County between Austin and Bastrop.",
  "Bee Cave": "West-side Hill Country communities.",
  Martindale: "Small-town service near San Marcos.",
  Luling: "Southeast Caldwell County.",
  Elgin: "Northeast of Austin in Bastrop County.",
};

export default function ServiceAreaPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: BUSINESS.siteUrl },
          { name: "Service Area", url: `${BUSINESS.siteUrl}/service-area` },
        ]}
      />

      {/* Dark hero strip */}
      <section className="relative isolate overflow-hidden bg-ink">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div
            className="absolute left-1/2 top-1/2 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-80"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(30,144,255,0.18) 0%, rgba(255,107,26,0.14) 50%, transparent 70%)",
            }}
          />
        </div>
        <div className="container-tight relative py-24 md:py-28">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-fire-yellow md:text-sm">
            Where we work
          </p>
          <h1 className="mt-4 max-w-4xl text-balance font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white md:text-6xl">
            Serving{" "}
            <span className="bg-fire-water-gradient bg-clip-text text-transparent">
              Central Texas.
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-on-dark-2 md:text-xl">
            Headquartered in {BUSINESS.address.city}, dispatched across Hays, Caldwell,
            Travis, and Bastrop counties. From a same-day AC repair in Kyle to a full
            system replacement in South Austin, we cover it.
          </p>
        </div>
        <FireWaterDivider />
      </section>

      {/* City list */}
      <section className="bg-cream py-20 md:py-28">
        <div className="container-tight">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-water-700 md:text-sm">
                Cities we serve
              </p>
              <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
                Central Texas, end to end.
              </h2>
              <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-graphite md:text-lg">
                From South Austin down to San Marcos and out into the Hill Country.
                Don&apos;t see your town? Call — chances are we still cover you.
              </p>
            </div>
          </Reveal>

          <ul className="mt-12 grid grid-cols-1 gap-4 md:mt-14 md:grid-cols-2 lg:grid-cols-3">
            {SERVICE_AREAS.map((city, i) => (
              <Reveal key={city} delay={i * 0.04} as="li">
                <div className="flex h-full items-start gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-bone/60">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-water-600/10 text-water-700"
                    aria-hidden="true"
                  >
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink">{city}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-graphite">
                      {cityNotes[city] ?? "Same Valley-wide service standard."}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Map embed */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-tight">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">
                Find us in {BUSINESS.address.city}.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base text-graphite md:text-lg">
                Our shop and dispatch are based here. Most calls go directly from this
                building to a truck on your driveway.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mx-auto mt-10 max-w-5xl overflow-hidden rounded-3xl ring-1 ring-bone shadow-sm">
              <iframe
                title={`Map of ${BUSINESS.address.city}, TX service area`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  `${BUSINESS.address.street}, ${BUSINESS.address.city}, ${BUSINESS.address.region} ${BUSINESS.address.postalCode}`,
                )}&t=&z=10&ie=UTF8&iwloc=&output=embed`}
                width="100%"
                height="450"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{ border: 0, display: "block" }}
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="border-y border-bone bg-cream py-16">
        <div className="container-tight text-center">
          <Reveal>
            <h2 className="font-display text-2xl font-bold text-ink md:text-3xl">
              Don&apos;t see your area listed?
            </h2>
            <p className="mt-3 text-base text-graphite md:text-lg">
              Call us — there&apos;s a good chance we still cover you.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                href={`tel:${BUSINESS.phoneRaw}`}
                variant="fire"
                size="lg"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                Call {BUSINESS.phone}
              </Button>
              <Button href="/contact" variant="water-outline-light" size="lg">
                Request a Quote
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
