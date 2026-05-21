import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";
import { LOGO_MASK_STYLE } from "@/components/ui/Logo";
import { FireWaterDivider } from "@/components/ui/FireWaterDivider";
import { BUSINESS, SERVICES } from "@/lib/constants";

const COMPANY_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#service-area", label: "Service Area" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-on-dark">
      <FireWaterDivider />

      <div className="container-tight py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt=""
                width={120}
                height={120}
                style={LOGO_MASK_STYLE}
              />
              <span className="font-display text-xl font-extrabold leading-none tracking-tight text-white">
                Insane Air <span className="text-fire-500">AZ</span>
              </span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-on-dark-2">
              Family-owned HVAC and refrigeration for the Greater Phoenix metro.
              Honest diagnostics, commercial-grade parts, and a {BUSINESS.warrantyYears}-year warranty
              on every install.
            </p>
            <address className="not-italic space-y-2 text-sm text-on-dark-2">
              <a
                href={`tel:${BUSINESS.phoneRaw}`}
                className="flex items-center gap-2 transition-colors hover:text-fire-yellow"
                aria-label={`Call Insane Air AZ at ${BUSINESS.phone}`}
              >
                <Phone className="h-4 w-4 text-fire-500" aria-hidden="true" />
                <span className="font-semibold text-white">{BUSINESS.phone}</span>
              </a>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="flex items-center gap-2 transition-colors hover:text-water-400"
              >
                <Mail className="h-4 w-4 text-water-500" aria-hidden="true" />
                {BUSINESS.email}
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-fire-500" aria-hidden="true" />
                <span>
                  {BUSINESS.address.street}
                  <br />
                  {BUSINESS.address.city}, {BUSINESS.address.region} {BUSINESS.address.postalCode}
                </span>
              </div>
            </address>
          </div>

          {/* Services */}
          <div>
            <h2 className="mb-5 font-display text-sm font-bold uppercase tracking-widest text-white">
              Services
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services#${s.slug}`}
                    className="text-on-dark-2 transition-colors hover:text-fire-yellow"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h2 className="mb-5 font-display text-sm font-bold uppercase tracking-widest text-white">
              Company
            </h2>
            <ul className="space-y-2.5 text-sm">
              {COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-on-dark-2 transition-colors hover:text-fire-yellow"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href="/es"
                  className="text-on-dark-2 transition-colors hover:text-fire-yellow"
                >
                  🌐 Español
                </Link>
              </li>
            </ul>
          </div>

          {/* Licensed & Insured */}
          <div>
            <h2 className="mb-5 font-display text-sm font-bold uppercase tracking-widest text-white">
              Licensed & Insured
            </h2>
            <ul className="space-y-2 text-sm text-on-dark-2">
              <li>
                <span className="font-semibold text-white">AZ ROC</span> #
                {BUSINESS.licenses.rocDual} · #{BUSINESS.licenses.rocCommercial} · #
                {BUSINESS.licenses.rocResidential}
              </li>
              <li>NATE Certified Technicians</li>
              <li>Bonded & Insured</li>
              <li className="pt-3">
                <span className="font-semibold text-fire-yellow">
                  {BUSINESS.warrantyYears}-Year Warranty
                </span>{" "}
                on installs
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-on-dark-2 md:flex-row md:items-center">
          <p>
            © {year} {BUSINESS.legalName}. Family-owned in {BUSINESS.address.city}, Arizona
            since {BUSINESS.founded}.
          </p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <li>
              <Link href="/privacy" className="hover:text-fire-yellow">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-fire-yellow">
                Terms
              </Link>
            </li>
            <li>
              <Link href="/accessibility" className="hover:text-fire-yellow">
                Accessibility
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
