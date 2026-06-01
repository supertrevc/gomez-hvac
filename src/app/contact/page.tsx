import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { FireWaterDivider } from "@/components/ui/FireWaterDivider";
import { ContactForm } from "@/components/sections/ContactForm";
import { BreadcrumbJsonLd } from "@/components/seo/StructuredData";
import { BUSINESS } from "@/lib/constants";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Contact — Call or Request a Quote",
  description: `Reach Gomez Heating & Air at ${BUSINESS.phone}. Family-owned HVAC serving Central Texas — South Austin, Kyle, Buda, and San Marcos. Request a free quote online or call directly.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: BUSINESS.siteUrl },
          { name: "Contact", url: `${BUSINESS.siteUrl}/contact` },
        ]}
      />

      {/* Dark hero strip */}
      <section className="relative isolate overflow-hidden bg-ink">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div
            className="absolute -right-32 top-0 h-[500px] w-[500px] rounded-full opacity-80"
            style={{
              background:
                "radial-gradient(circle, rgba(255,107,26,0.22) 0%, transparent 65%)",
            }}
          />
        </div>
        <div className="container-tight relative py-24 md:py-28">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-fire-yellow md:text-sm">
            Get in touch
          </p>
          <h1 className="mt-4 max-w-4xl text-balance font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white md:text-6xl">
            Call us.{" "}
            <span className="text-fire-500">We pick up.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-on-dark-2 md:text-xl">
            The fastest way to a real ETA is the phone. Or fill out the form and we&apos;ll
            call you back. No bots, no national call center — just us.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button
              href={`tel:${BUSINESS.phoneRaw}`}
              variant="fire"
              size="xl"
              pulse
              aria-label={`Call ${BUSINESS.phone}`}
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              Call {BUSINESS.phone}
            </Button>
            <a
              href="#quote-form"
              className="text-sm font-semibold text-on-dark-2 underline-offset-4 hover:text-fire-yellow hover:underline"
            >
              Or use the form below ↓
            </a>
          </div>
        </div>
        <FireWaterDivider />
      </section>

      {/* Two-column body */}
      <section className="bg-cream py-20 md:py-28">
        <div className="container-tight">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-5 lg:gap-16">
            {/* Form column */}
            <div className="lg:col-span-3">
              <Reveal>
                <h2
                  id="quote-form"
                  className="font-display text-2xl font-bold tracking-tight text-ink md:text-3xl"
                >
                  Request a free quote
                </h2>
                <p className="mt-3 text-base leading-relaxed text-graphite md:text-lg">
                  Tell us what&apos;s going on and we&apos;ll call you back as soon as we
                  can — usually the same day during normal hours.
                </p>
              </Reveal>
              <Reveal delay={0.05}>
                <div className="mt-8">
                  <ContactForm />
                </div>
              </Reveal>
            </div>

            {/* Direct contact column */}
            <aside className="lg:col-span-2">
              <Reveal>
                <div className="sticky top-28 flex flex-col gap-6">
                  <div className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-bone/60 md:p-8">
                    <p className="text-xs font-bold uppercase tracking-widest text-fire-700">
                      Direct line
                    </p>
                    <a
                      href={`tel:${BUSINESS.phoneRaw}`}
                      className="mt-2 block font-display text-3xl font-extrabold text-fire-600 hover:text-fire-700 md:text-4xl"
                    >
                      {BUSINESS.phone}
                    </a>
                    <p className="mt-3 text-sm text-graphite">
                      Goes straight to us — not a call center.
                    </p>
                  </div>

                  <ul className="space-y-4 rounded-2xl bg-white p-7 shadow-sm ring-1 ring-bone/60 md:p-8">
                    <li className="flex items-start gap-3">
                      <Mail
                        className="mt-1 h-5 w-5 shrink-0 text-water-600"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-muted">
                          Email
                        </p>
                        <a
                          href={`mailto:${BUSINESS.email}`}
                          className="text-base font-semibold text-ink hover:text-water-700"
                        >
                          {BUSINESS.email}
                        </a>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <MapPin
                        className="mt-1 h-5 w-5 shrink-0 text-fire-600"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-muted">
                          Shop
                        </p>
                        <address className="not-italic text-base font-semibold text-ink">
                          {BUSINESS.address.street}
                          <br />
                          {BUSINESS.address.city}, {BUSINESS.address.region}{" "}
                          {BUSINESS.address.postalCode}
                        </address>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Clock
                        className="mt-1 h-5 w-5 shrink-0 text-water-600"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-muted">
                          Hours
                        </p>
                        <p className="text-base font-semibold text-ink">
                          {BUSINESS.hours.weekdays}
                        </p>
                        <p className="text-sm text-graphite">
                          {BUSINESS.hours.emergency}
                        </p>
                      </div>
                    </li>
                  </ul>

                  <div className="flex items-start gap-3 rounded-2xl border-2 border-fire-500 bg-fire-500/[0.06] p-6">
                    <AlertTriangle
                      className="mt-0.5 h-5 w-5 shrink-0 text-fire-700"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-ink">Emergency?</p>
                      <p className="mt-1 text-sm text-graphite">
                        Don&apos;t wait on the form.{" "}
                        <a
                          href={`tel:${BUSINESS.phoneRaw}`}
                          className="font-semibold text-fire-700 underline hover:text-fire-600"
                        >
                          Call us directly
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-tight">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink md:text-3xl">
                Find us in {BUSINESS.address.city}.
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-base text-graphite md:text-lg">
                Family-owned, family-operated. Drop by, or call ahead.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mx-auto mt-10 max-w-5xl overflow-hidden rounded-3xl shadow-sm ring-1 ring-bone">
              <iframe
                title={`Map of Gomez Heating & Air — ${BUSINESS.address.street}, ${BUSINESS.address.city}`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  `${BUSINESS.address.street}, ${BUSINESS.address.city}, ${BUSINESS.address.region} ${BUSINESS.address.postalCode}`,
                )}&t=&z=12&ie=UTF8&iwloc=&output=embed`}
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
    </>
  );
}
