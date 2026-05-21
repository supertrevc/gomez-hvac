"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { LOGO_MASK_STYLE } from "@/components/ui/Logo";
import { BUSINESS } from "@/lib/constants";
import { track } from "@/lib/analytics";

interface NavLink {
  href: string;
  label: string;
}

interface MobileMenuProps {
  navLinks: NavLink[];
}

export function MobileMenu({ navLinks }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      closeRef.current?.focus();
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10 lg:hidden"
      >
        <Menu className="h-6 w-6" aria-hidden="true" />
      </button>

      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-[60] flex flex-col bg-ink text-white lg:hidden"
        >
          <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt=""
                width={40}
                height={40}
                style={LOGO_MASK_STYLE}
              />
              <span className="font-display text-xl font-extrabold tracking-tight text-white">
                Insane Air <span className="text-fire-500">AZ</span>
              </span>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-white hover:bg-white/10"
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Primary mobile"
            className="flex flex-1 flex-col gap-1 overflow-y-auto px-6 py-8"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-4 font-display text-xl font-semibold text-white transition-colors hover:bg-white/5 hover:text-fire-400"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="border-t border-white/10 bg-charcoal p-6">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-on-dark-2">
              Need service now?
            </p>
            <div className="flex flex-col gap-3">
              <Button
                href={`tel:${BUSINESS.phoneRaw}`}
                variant="fire"
                size="lg"
                fullWidth
                onClick={() => {
                  track("cta_click_phone", { location: "mobile_menu" });
                  setOpen(false);
                }}
                aria-label={`Call Insane Air AZ at ${BUSINESS.phone}`}
              >
                <span aria-hidden="true">📞</span>
                Call {BUSINESS.phone}
              </Button>
              <Button
                href="#contact"
                variant="water-outline-dark"
                size="lg"
                fullWidth
                onClick={() => {
                  track("cta_click_quote", { location: "mobile_menu" });
                  setOpen(false);
                }}
              >
                Request a Quote
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
