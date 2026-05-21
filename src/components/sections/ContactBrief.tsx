import { Phone, Mail, MapPin, Clock, AlertTriangle } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import { BUSINESS } from "@/lib/constants";

/**
 * Condensed Contact section for the single-page homepage.
 * Form on the left, direct contact + emergency callout on the right.
 * The standalone /contact page still exists with the embedded map.
 */
export function ContactBrief() {
  return (
    <section id="contact" className="bg-white py-20 md:py-28">
      <div className="container-tight">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-fire-700 md:text-sm">
            Get in touch
          </p>
          <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
            Call us.{" "}
            <span className="text-fire-600">We pick up.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-graphite md:text-lg">
            The fastest way to a real ETA is the phone. Or fill out the form below and
            we&apos;ll call you back. No bots, no national call center — just us.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-12">
          {/* Form */}
          <div className="lg:col-span-3">
            <ContactForm />
          </div>

          {/* Direct contact + emergency */}
          <aside className="space-y-6 lg:col-span-2">
            <div className="rounded-2xl bg-cream p-7 shadow-sm ring-1 ring-bone/60 md:p-8">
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

            <ul className="space-y-4 rounded-2xl bg-cream p-7 shadow-sm ring-1 ring-bone/60 md:p-8">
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
                    className="break-words text-base font-semibold text-ink hover:text-water-700"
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
                  <p className="text-sm text-graphite">{BUSINESS.hours.emergency}</p>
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
                    <Phone className="-mt-0.5 inline-block h-4 w-4" aria-hidden="true" />{" "}
                    Call us directly
                  </a>
                  .
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
