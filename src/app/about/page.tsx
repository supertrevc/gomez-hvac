import type { Metadata } from "next";
import { Heart, Hammer, Handshake, Award } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { FireWaterDivider } from "@/components/ui/FireWaterDivider";
import { BreadcrumbJsonLd } from "@/components/seo/StructuredData";
import { BUSINESS } from "@/lib/constants";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "About — Family-Owned HVAC in Glendale, AZ",
  description: `Insane Air AZ has been Phoenix metro's family-owned HVAC and refrigeration company since ${BUSINESS.founded}. Founded by ${BUSINESS.owner}. NATE-certified, licensed, bonded.`,
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: Heart,
    color: "fire" as const,
    title: "Honesty",
    body: "We diagnose the real problem and tell you straight. You only pay for what you actually need. No invented repairs, no commission-driven upsells.",
  },
  {
    icon: Hammer,
    color: "water" as const,
    title: "Craftsmanship",
    body: "Commercial-grade materials, code-compliant installs, every connection checked. We build it like it's our own home, because some of our installs are.",
  },
  {
    icon: Handshake,
    color: "fire" as const,
    title: "Respect",
    body: "Your home, your time, your wallet. We treat all three the way we'd want ours treated. Shoe covers on, mess cleaned up, garbage taken out.",
  },
];

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: BUSINESS.siteUrl },
          { name: "About", url: `${BUSINESS.siteUrl}/about` },
        ]}
      />

      {/* Dark hero strip — large logo + tagline */}
      <section className="relative isolate overflow-hidden bg-ink">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div
            className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-80"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(255,107,26,0.18) 0%, rgba(30,144,255,0.14) 45%, transparent 70%)",
            }}
          />
        </div>
        <div className="container-tight relative pb-24 pt-28 text-center md:pb-28 md:pt-36">
          <div className="flex justify-center">
            <Logo size="2xl" priority />
          </div>
          <h1 className="mx-auto mt-10 max-w-3xl text-balance font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white md:text-6xl">
            Fire and ice.{" "}
            <span className="bg-fire-water-gradient bg-clip-text text-transparent">
              We master both.
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-on-dark-2 md:text-xl">
            Family-owned in {BUSINESS.address.city}, dispatched across the Valley.
            HVAC and commercial refrigeration done the way we&apos;d want it done in
            our own home.
          </p>
        </div>
        <FireWaterDivider />
      </section>

      {/* Company story */}
      <section className="bg-cream py-20 md:py-28">
        <div className="container-narrow">
          <Reveal>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-fire-700 md:text-sm">
              Our story
            </p>
            <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">
              Founded by {BUSINESS.owner} in {BUSINESS.founded}.
            </h2>
            <div className="mt-8 space-y-5 text-pretty text-lg leading-relaxed text-graphite">
              <p>
                {BUSINESS.owner} spent years working under bigger HVAC outfits
                watching customers get sold equipment they didn&apos;t need and quoted
                repairs that should have been warranty calls. In {BUSINESS.founded}{" "}
                he started Insane Air AZ to do it the way he&apos;d want it done at his
                own house.
              </p>
              <p>
                We&apos;re still family-owned and operated. Adam still pulls wrenches.
                The phone goes to a person, not a call center. And every install we
                touch carries a {BUSINESS.warrantyYears}-year warranty on parts and
                workmanship — because if we&apos;re not willing to stand behind our
                work for three years, we shouldn&apos;t be doing it.
              </p>
              <p>
                {/* [PLACEHOLDER: Adam's bio paragraph — personal note he wants on the page] */}
                Outside the truck, we treat your home like our own — shoe covers
                on, mess cleaned up, garbage taken out on the way out. The little
                stuff matters.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why Arizona */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-tight">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-water-700 md:text-sm">
                Why Arizona is different
              </p>
              <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">
                Phoenix HVAC isn&apos;t the same as Seattle HVAC.
              </h2>
              <div className="mt-6 space-y-4 text-pretty text-base leading-relaxed text-graphite md:text-lg">
                <p>
                  Out here a system runs hard for months at a time in 110°+ heat,
                  then gets pelted with monsoon dust, then handles a few hard
                  freezes in January. That duty cycle wrecks units that were
                  specced for moderate climates.
                </p>
                <p>
                  We install commercial-grade equipment on residential jobs when
                  it makes sense. Heavier-gauge coils, oversized capacitors,
                  pressure switches rated above the spec. It costs slightly more
                  up front and saves you a unit replacement five years from now.
                </p>
                <p>
                  We don&apos;t guess at sizing. Every install starts with a Manual J
                  load calc against your actual square footage, insulation, and
                  window load — not a contractor&apos;s eyeball estimate.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="relative aspect-square overflow-hidden rounded-3xl bg-ink shadow-xl">
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 30% 30%, rgba(30,144,255,0.35) 0%, transparent 55%), radial-gradient(circle at 70% 70%, rgba(255,107,26,0.4) 0%, transparent 55%)",
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Logo size="2xl" />
                </div>
                {/* IMAGE: Adam on a rooftop install in summer — replace before launch */}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Meet the team */}
      <section className="bg-cream py-20 md:py-28">
        <div className="container-tight">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-fire-700 md:text-sm">
                The crew
              </p>
              <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
                Meet the people on your roof.
              </h2>
            </div>
          </Reveal>

          <ul className="mt-12 grid grid-cols-1 gap-6 md:mt-14 md:grid-cols-3 md:gap-8">
            {[
              {
                name: BUSINESS.owner,
                role: "Owner & Lead Technician",
                creds: "NATE Certified · 15+ years HVAC/R",
                bio: "[PLACEHOLDER: Adam's short bio. Suggested: years in the trade, what got him into it, why he started the company.]",
                initials: "AD",
                color: "fire" as const,
              },
              {
                name: "Jayson Lee Adair",
                role: "[PLACEHOLDER: role — confirm with Adam]",
                creds: "[PLACEHOLDER: certifications]",
                bio: "[PLACEHOLDER: bio — Jayson is listed on the AZ ROC license. Confirm role and bio with Adam.]",
                initials: "JA",
                color: "water" as const,
              },
              {
                name: "The rest of the crew",
                role: "Technicians & Install Team",
                creds: "All in-house. No subcontractors.",
                bio: "[PLACEHOLDER: confirm other team members and bios with Adam. Replace this catch-all card with individual team member cards once names are confirmed.]",
                initials: "TC",
                color: "fire" as const,
              },
            ].map((member) => (
              <li
                key={member.name}
                className="flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-bone/60 md:p-8"
              >
                <div
                  className={`inline-flex h-20 w-20 items-center justify-center rounded-full font-display text-2xl font-extrabold text-white ${
                    member.color === "fire"
                      ? "bg-gradient-to-br from-fire-500 to-fire-700"
                      : "bg-gradient-to-br from-water-500 to-water-700"
                  }`}
                  aria-hidden="true"
                >
                  {member.initials}
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-ink">
                  {member.name}
                </h3>
                <p className="text-sm font-semibold text-fire-700">
                  {member.role}
                </p>
                <p className="mt-1 text-xs uppercase tracking-widest text-muted">
                  {member.creds}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-graphite">
                  {member.bio}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-tight">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-fire-700 md:text-sm">
                What we believe
              </p>
              <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
                Three things we don&apos;t compromise on.
              </h2>
            </div>
          </Reveal>

          <ul className="mt-14 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-3 md:gap-8">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <Reveal key={v.title} delay={i * 0.08} as="li">
                  <Card accent={v.color} className="h-full">
                    <div
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${
                        v.color === "fire"
                          ? "bg-fire-500 text-white"
                          : "bg-water-600 text-white"
                      }`}
                      aria-hidden="true"
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-bold text-ink">
                      {v.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-graphite">
                      {v.body}
                    </p>
                  </Card>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Certifications */}
      <section className="bg-cream py-20 md:py-28">
        <div className="container-narrow">
          <Reveal>
            <div
              className="relative rounded-3xl bg-white p-8 shadow-lg md:p-12"
              style={{
                background:
                  "linear-gradient(white, white) padding-box, linear-gradient(135deg, #FF6B1A 0%, #FFC53D 50%, #1E90FF 100%) border-box",
                border: "2px solid transparent",
              }}
            >
              <div className="flex flex-col items-start gap-6 md:flex-row md:items-center">
                <div
                  className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-fire-500 via-fire-yellow to-water-600 text-white shadow-md"
                  aria-hidden="true"
                >
                  <Award className="h-8 w-8" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-2xl font-bold text-ink md:text-3xl">
                    Licensed, bonded, and certified.
                  </h3>
                  <ul className="mt-4 grid grid-cols-1 gap-3 text-sm text-graphite md:grid-cols-2 md:text-base">
                    <li>
                      <span className="font-semibold text-ink">AZ ROC</span>{" "}
                      #{BUSINESS.licenses.rocDual} — Specialty Dual
                    </li>
                    <li>
                      <span className="font-semibold text-ink">AZ ROC</span>{" "}
                      #{BUSINESS.licenses.rocCommercial} — Specialty Commercial
                    </li>
                    <li>
                      <span className="font-semibold text-ink">AZ ROC</span>{" "}
                      #{BUSINESS.licenses.rocResidential} — Specialty Residential
                    </li>
                    <li>
                      <span className="font-semibold text-ink">NATE</span>{" "}
                      Certified technicians
                    </li>
                    <li>Fully bonded &amp; insured</li>
                    <li>
                      <span className="font-semibold text-ink">
                        {BUSINESS.warrantyYears}-year warranty
                      </span>{" "}
                      on installs
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-tight text-center">
          <Reveal>
            <h2 className="mx-auto max-w-3xl text-balance font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
              Ready to work with a contractor who gives a damn?
            </h2>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href="/contact" variant="fire" size="xl">
                Request a Quote
              </Button>
              <Button
                href={`tel:${BUSINESS.phoneRaw}`}
                variant="water-outline-light"
                size="xl"
              >
                Call {BUSINESS.phone}
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
