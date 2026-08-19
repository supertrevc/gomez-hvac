import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LocalBusinessJsonLd } from "@/components/seo/StructuredData";
import { BUSINESS } from "@/lib/constants";
import { IS_INDEXABLE } from "@/lib/search-visibility.mjs";
import { GA_MEASUREMENT_ID } from "@/lib/analytics";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.siteUrl),
  title: {
    default: `${BUSINESS.shortName} — Central Texas HVAC | Family-Owned Since ${BUSINESS.foundingYear}`,
    template: `%s | ${BUSINESS.shortName}`,
  },
  description: `Family-owned HVAC repair, installation, and replacement across Central Texas — Niederwald, Buda, Kyle, San Marcos, and South Austin. Serving the area since ${BUSINESS.foundingYear}, fully licensed & insured, 24/7 emergency service. Call ${BUSINESS.phone}.`,
  applicationName: BUSINESS.shortName,
  authors: [{ name: BUSINESS.owner }],
  generator: "Next.js",
  keywords: [
    "Central Texas HVAC",
    "South Austin AC repair",
    "Kyle TX HVAC",
    "Buda AC repair",
    "San Marcos HVAC",
    "Niederwald HVAC",
    "AC installation Central Texas",
    "furnace repair Austin",
    "heat pump services Hays County",
    "24/7 emergency HVAC Austin",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BUSINESS.siteUrl,
    siteName: BUSINESS.shortName,
    title: `${BUSINESS.shortName} — Central Texas HVAC`,
    description: `Family-owned HVAC for Central Texas — South Austin, Kyle, Buda, San Marcos, and the surrounding area. Serving the area since ${BUSINESS.foundingYear}, fully licensed & insured.`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${BUSINESS.shortName} — Central Texas HVAC`,
    description: `Family-owned HVAC for Central Texas — South Austin, Kyle, Buda, San Marcos, and the surrounding area.`,
  },
  /**
   * Inherited by every route that does not set its own `robots`.
   *
   * Driven by SITE_SEARCH_VISIBILITY (src/lib/search-visibility.mjs) and
   * noindex by default: this is a prospect concept, and it must not turn up in
   * Google until the client buys the site and we launch it deliberately. The
   * matching X-Robots-Tag header is set in the Next config.
   */
  robots: IS_INDEXABLE
    ? {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      }
    : {
        index: false,
        follow: false,
        noarchive: true,
        noimageindex: true,
        googleBot: {
          index: false,
          follow: false,
          noarchive: true,
          noimageindex: true,
        },
      },
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/",
      "es-US": "/es",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-cream font-sans antialiased">
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <LocalBusinessJsonLd />
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}', { anonymize_ip: true });
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
