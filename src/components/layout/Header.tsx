import Image from "next/image";
import { MobileMenu } from "./MobileMenu";
import { LOGO_MASK_STYLE } from "@/components/ui/Logo";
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
          className="flex items-center gap-3"
          aria-label="Insane Air AZ — home"
        >
          <Image
            src="/logo.png"
            alt=""
            width={120}
            height={120}
            style={LOGO_MASK_STYLE}
            priority
          />
          <span className="font-display text-xl font-extrabold tracking-tight text-white">
            Insane Air <span className="text-fire-500">AZ</span>
          </span>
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
            aria-label={`Call Insane Air AZ at ${BUSINESS.phone}`}
            className="flex items-center gap-2 text-sm font-medium text-white hover:text-fire-400 transition-colors"
          >
            <span aria-hidden="true">📞</span>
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
