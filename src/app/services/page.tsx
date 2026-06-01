import type { Metadata } from "next";
import Link from "next/link";
import {
  Snowflake,
  Building2,
  Refrigerator,
  Flame,
  Wind,
  Wrench,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { FireWaterDivider } from "@/components/ui/FireWaterDivider";
import { BreadcrumbJsonLd } from "@/components/seo/StructuredData";
import { SERVICES, BUSINESS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Services — Central Texas AC Repair, Installation & Heating",
  description:
    "AC repair, installation, and replacement; furnace and heating service; heat pumps, mini-splits, ductwork, thermostats, air purification, and 24/7 emergency HVAC across Central Texas.",
  alternates: { canonical: "/services" },
};

const iconMap = {
  Snowflake,
  Building2,
  Refrigerator,
  Flame,
  Wind,
  Wrench,
};

const coolingSlugs = ["ac-repair", "ac-installation", "ac-replacement"];
const heatingSlugs = [
  "furnace-repair",
  "furnace-installation",
  "heating-replacement",
  "heat-pump",
  "emergency-hvac",
];
const neutralSlugs = [
  "hvac-maintenance",
  "ductwork-repair",
  "thermostat-installation",
  "mini-splits",
  "air-purification",
  "humidifier-dehumidifier",
  "uv-sanitizer",
];

function ServiceBlock({
  slug,
  zone,
}: {
  slug: string;
  zone: "cooling" | "heating" | "neutral";
}) {
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return null;
  const Icon = iconMap[service.icon as keyof typeof iconMap] ?? Wrench;
  const accent =
    zone === "cooling" ? "water" : zone === "heating" ? "fire" : "neutral";

  return (
    <Reveal as="article">
      <div
        id={service.slug}
        className="scroll-mt-24 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-bone/60 md:p-12"
      >
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
          <div
            className={cn(
              "flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl shadow-md",
              accent === "fire"
                ? "bg-fire-500 text-white"
                : accent === "water"
                  ? "bg-water-600 text-white"
                  : "bg-gradient-to-br from-fire-500 to-water-600 text-white",
            )}
            aria-hidden="true"
          >
            <Icon className="h-10 w-10" />
          </div>
          <div className="flex-1">
            <h3 className="font-display text-2xl font-bold tracking-tight text-ink md:text-3xl">
              {service.name}
            </h3>
            <p className="mt-3 text-pretty text-base leading-relaxed text-graphite md:text-lg">
              {service.long}
            </p>
            <ul className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
              {service.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm text-graphite">
                  <CheckCircle2
                    className={cn(
                      "mt-0.5 h-5 w-5 shrink-0",
                      accent === "fire"
                        ? "text-fire-600"
                        : accent === "water"
                          ? "text-water-600"
                          : "text-graphite",
                    )}
                    aria-hidden="true"
                  />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Button
                href="/contact"
                variant={accent === "fire" ? "fire" : "water-outline-light"}
                size="md"
              >
                Get a quote for {service.name.toLowerCase()}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: BUSINESS.siteUrl },
          { name: "Services", url: `${BUSINESS.siteUrl}/services` },
        ]}
      />

      {/* Dark hero strip */}
      <section className="relative isolate overflow-hidden bg-ink">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div
            className="absolute -left-32 top-0 h-[500px] w-[500px] rounded-full opacity-80"
            style={{
              background:
                "radial-gradient(circle, rgba(30,144,255,0.2) 0%, transparent 65%)",
            }}
          />
          <div
            className="absolute -right-32 bottom-0 h-[500px] w-[500px] rounded-full opacity-80"
            style={{
              background:
                "radial-gradient(circle, rgba(255,107,26,0.22) 0%, transparent 65%)",
            }}
          />
        </div>
        <div className="container-tight relative py-24 md:py-28">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-fire-yellow md:text-sm">
            What we do
          </p>
          <h1 className="mt-4 max-w-4xl text-balance font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white md:text-6xl">
            Heating, cooling, and air quality —{" "}
            <span className="bg-fire-water-gradient bg-clip-text text-transparent">
              done right.
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-on-dark-2 md:text-xl">
            Everything from a same-day AC repair to a full system replacement,
            handled by a licensed, insured family business with {BUSINESS.experience}
            {" "}of experience. Free estimates on installs and ductwork.
          </p>
        </div>
        <FireWaterDivider />
      </section>

      {/* Cooling zone */}
      <section className="bg-cream py-20 md:py-28">
        <div className="container-tight">
          <Reveal>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-water-700 md:text-sm">
              Air conditioning
            </p>
            <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
              When a humid 100° August hits, this is what we do.
            </h2>
          </Reveal>
          <div className="mt-12 flex flex-col gap-6 md:mt-14 md:gap-8">
            {coolingSlugs.map((slug) => (
              <ServiceBlock key={slug} slug={slug} zone="cooling" />
            ))}
          </div>
        </div>
      </section>

      {/* Neutral middle */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-tight">
          <Reveal>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-graphite md:text-sm">
              Maintenance &amp; air quality
            </p>
            <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
              The boring stuff that prevents the emergencies.
            </h2>
          </Reveal>
          <div className="mt-12 flex flex-col gap-6 md:mt-14 md:gap-8">
            {neutralSlugs.map((slug) => (
              <ServiceBlock key={slug} slug={slug} zone="neutral" />
            ))}
          </div>
        </div>
      </section>

      {/* Heating zone */}
      <section className="bg-cream py-20 md:py-28">
        <div className="container-tight">
          <Reveal>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-fire-700 md:text-sm">
              Heating &amp; emergencies
            </p>
            <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
              Central Texas freezes are real. We&apos;re ready for them.
            </h2>
          </Reveal>
          <div className="mt-12 flex flex-col gap-6 md:mt-14 md:gap-8">
            {heatingSlugs.map((slug) => (
              <ServiceBlock key={slug} slug={slug} zone="heating" />
            ))}
          </div>
        </div>
      </section>

      {/* Why us vs. the big chains */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-tight">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-fire-700 md:text-sm">
                Why Gomez Heating &amp; Air
              </p>
              <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
                Family-owned beats franchise, every time.
              </h2>
            </div>
          </Reveal>
          <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
            {[
              {
                title: "No commissioned upsells",
                body: "We diagnose the real problem and tell you straight. The recommendation is the truth, not a quota — you only pay for what you actually need.",
              },
              {
                title: "Phone goes to a person",
                body: "Not a national call center routing through five menus. Adan Gomez or someone on the crew, every time.",
              },
              {
                title: "Built for Central Texas",
                body: "Equipment sized for humid triple-digit summers and the hard freezes that hit in February 2021 — not a one-size-fits-all spec.",
              },
              {
                title: "Free estimates & financing",
                body: "Free estimates on installations and ductwork, with financing available through Wells Fargo so a new system doesn't have to be paid all at once.",
              },
            ].map((b) => (
              <Reveal key={b.title} as="article">
                <div className="rounded-2xl bg-cream p-7 md:p-8">
                  <h3 className="font-display text-xl font-bold text-ink">
                    {b.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-graphite">
                    {b.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button href="/contact" variant="fire" size="xl">
              Get a quote
            </Button>
          </div>
        </div>
      </section>

      {/* Quick service jumps */}
      <section className="border-y border-bone bg-cream py-12">
        <div className="container-tight">
          <p className="text-center text-xs font-bold uppercase tracking-[0.25em] text-muted">
            Jump to a service
          </p>
          <ul className="mt-5 flex flex-wrap justify-center gap-2.5">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`#${s.slug}`}
                  className="inline-flex items-center rounded-full border border-bone bg-white px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-fire-500 hover:text-fire-700"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
