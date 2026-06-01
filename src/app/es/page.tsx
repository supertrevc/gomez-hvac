import type { Metadata } from "next";
import Link from "next/link";
import {
  Phone,
  Snowflake,
  Flame,
  Wind,
  Wrench,
  Building2,
  Languages,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { FireWaterDivider } from "@/components/ui/FireWaterDivider";
import { ContactForm } from "@/components/sections/ContactForm";
import { BUSINESS } from "@/lib/constants";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Gomez Heating & Air — Climatización en español en Central Texas",
  description: `Empresa familiar de climatización en el centro de Texas — South Austin, Kyle, Buda y San Marcos. Sirviendo el área desde ${BUSINESS.foundingYear}. Servicio honesto, con licencia y asegurados. Llame al ${BUSINESS.phone}.`,
  alternates: {
    canonical: "/es",
    languages: { "en-US": "/", "es-US": "/es" },
  },
};

const servicios = [
  {
    icon: Snowflake,
    title: "Reparación e instalación de aire acondicionado",
    body: "Servicio el mismo día para hogares en el centro de Texas. Unidades dimensionadas correctamente para nuestros veranos calurosos y húmedos.",
    accent: "water" as const,
  },
  {
    icon: Snowflake,
    title: "Reemplazo de aire acondicionado",
    body: "Cambiamos su unidad vieja por un sistema moderno y eficiente. Estimados gratis y financiamiento disponible.",
    accent: "water" as const,
  },
  {
    icon: Flame,
    title: "Calefacción y hornos",
    body: "Hornos a gas, bombas de calor y sistemas duales. Las heladas en Texas son reales — la tormenta de febrero de 2021 lo demostró.",
    accent: "fire" as const,
  },
  {
    icon: Building2,
    title: "Reparación de ductos",
    body: "Ductos con fugas o colapsados reparados para mejor flujo de aire y menos puntos fríos en la casa.",
    accent: "water" as const,
  },
  {
    icon: Wind,
    title: "Mini splits y sistemas sin ductos",
    body: "Soluciones eficientes para garajes, talleres y habitaciones adicionales.",
    accent: "fire" as const,
  },
  {
    icon: Wrench,
    title: "Servicio de emergencia 24/7",
    body: "Cuando el aire o la calefacción fallan a la peor hora, contestamos — de día o de noche.",
    accent: "fire" as const,
  },
];

export default function EsPage() {
  return (
    <>
      {/* Dark hero in Spanish */}
      <section className="relative isolate overflow-hidden bg-ink">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div
            className="absolute -right-32 -top-32 h-[640px] w-[640px] rounded-full opacity-90"
            style={{
              background:
                "radial-gradient(circle, rgba(255,107,26,0.28) 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute -left-32 -bottom-32 h-[640px] w-[640px] rounded-full opacity-90"
            style={{
              background:
                "radial-gradient(circle, rgba(30,144,255,0.22) 0%, transparent 70%)",
            }}
          />
        </div>

        <div className="container-tight relative pb-24 pt-28 md:pb-32 md:pt-36">
          <div className="flex flex-col items-start gap-7 md:gap-9">
            <div className="hidden md:block">
              <Logo size="xl" priority />
            </div>
            <div className="flex items-center gap-3">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-fire-yellow md:text-sm">
                Empresa familiar · desde {BUSINESS.foundingYear}
              </p>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs text-on-dark-2 hover:text-fire-yellow"
              >
                <Languages className="h-3.5 w-3.5" aria-hidden="true" />
                English
              </Link>
            </div>

            <h1 className="max-w-4xl text-balance font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-white md:text-7xl">
              Cuando agosto llega a 100° — o febrero se congela — nosotros{" "}
              <span className="text-fire-500">respondemos</span>.
            </h1>

            <p className="max-w-2xl text-pretty text-lg leading-relaxed text-on-dark-2 md:text-xl">
              Climatización para el centro de Texas — South Austin, Kyle, Buda y San
              Marcos. Empresa familiar con licencia y asegurados, diagnósticos honestos
              y servicio de emergencia 24/7.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button
                href={`tel:${BUSINESS.phoneRaw}`}
                variant="fire"
                size="xl"
                aria-label={`Llamar a ${BUSINESS.phone}`}
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                Llamar {BUSINESS.phone}
              </Button>
              <Button href="#cotizacion" variant="water-outline-dark" size="xl">
                Pedir cotización
              </Button>
            </div>

            <p className="text-sm text-on-dark-2">
              {/* TODO: confirm Spanish service with owner — the client's existing
                  site has no Spanish content, so this claim is unverified. */}
              Atención en español disponible.
            </p>
          </div>
        </div>
        <FireWaterDivider />
      </section>

      {/* Servicios */}
      <section className="bg-cream py-20 md:py-28">
        <div className="container-tight">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-fire-700 md:text-sm">
                Lo que hacemos
              </p>
              <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
                Frío y calor — bien hechos.
              </h2>
            </div>
          </Reveal>

          <ul className="mt-14 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
            {servicios.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.title} delay={i * 0.05} as="li">
                  <div className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-bone/60 md:p-8">
                    <div
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-xl shadow-sm ${
                        s.accent === "fire"
                          ? "bg-fire-500 text-white"
                          : "bg-water-600 text-white"
                      }`}
                      aria-hidden="true"
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-ink">
                      {s.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-graphite">
                      {s.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Cotización */}
      <section id="cotizacion" className="bg-white py-20 md:py-28">
        <div className="container-tight">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-water-700 md:text-sm">
                Cotización gratis
              </p>
              <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
                Cuéntanos qué necesitas.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-graphite md:text-lg">
                Llene el formulario y le devolveremos la llamada lo antes posible — normalmente el mismo día en horario laboral.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="mx-auto mt-10 max-w-2xl">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative isolate overflow-hidden bg-ink py-20 text-center md:py-24">
        <FireWaterDivider className="absolute top-0 left-0 right-0" />
        <div className="container-tight relative">
          <h2 className="mx-auto max-w-3xl text-balance font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-white md:text-5xl">
            ¿Aire roto? <span className="text-fire-500">Llámenos ya.</span>
          </h2>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              href={`tel:${BUSINESS.phoneRaw}`}
              variant="fire"
              size="xl"
              pulse
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              {BUSINESS.phone}
            </Button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-on-dark-2 hover:text-fire-yellow"
            >
              <Languages className="h-4 w-4" aria-hidden="true" />
              View in English
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
