import Image from "next/image";
import { Phone } from "lucide-react";
import { MobileMenu } from "./MobileMenu";
import { BUSINESS } from "@/lib/constants";

const navLinks = [
  { label: "Home", href: "#top" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Service Area", href: "#service-area" },
  { label: "Contact", href: "#contact" },
];

/**
 * Permanently dark header. No scroll listener, no state, no conditional
 * colors — `bg-ink/95 backdrop-blur-md` is the same on every section,
 * so white text stays readable everywhere.
 */
export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-ink/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo + Wordmark */}
        <a
          href="#top"
          className="flex items-center"
          aria-label="Gomez Heating & Air Conditioning, LLC — home"
        >
          {/* Full horizontal logo already contains the wordmark — no separate
              text element. Black-background PNG sits on the dark header, so it
              blends rather than showing a black box. */}
          <Image
            src="/Gomez-Heating-and-Air-Conditioning-LLC-Logo.png"
            alt="Gomez Heating & Air Conditioning, LLC"
            width={400}
            height={150}
            priority
            className="h-11 w-auto md:h-12"
          />
        </a>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white hover:text-fire-400 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Phone + CTA */}
        <div className="hidden lg:flex items-center gap-6">
          <a
            href={`tel:${BUSINESS.phoneRaw}`}
            aria-label={`Call Gomez Heating & Air at ${BUSINESS.phone}`}
            className="flex items-center gap-2 text-sm font-medium text-white hover:text-fire-400 transition-colors"
          >
            <Phone className="h-4 w-4 text-white" aria-hidden="true" />
            {BUSINESS.phone}
          </a>
          <a
            href="#contact"
            className="bg-fire-500 hover:bg-fire-600 text-white font-semibold px-5 py-2.5 rounded-lg shadow-md hover:shadow-lg transition-all"
          >
            Get a Quote
          </a>
        </div>

        {/* Mobile hamburger */}
        <MobileMenu navLinks={navLinks} />
      </div>
    </header>
  );
}
