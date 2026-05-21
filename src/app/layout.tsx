import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LocalBusinessJsonLd } from "@/components/seo/StructuredData";
import { BUSINESS } from "@/lib/constants";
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
    default: `${BUSINESS.shortName} — Phoenix HVAC & Refrigeration | Family-Owned Since ${BUSINESS.founded}`,
    template: `%s | ${BUSINESS.shortName}`,
  },
  description: `NATE-certified HVAC and refrigeration in the Greater Phoenix metro. Residential, commercial, and refrigeration service with a ${BUSINESS.warrantyYears}-year warranty. Call ${BUSINESS.phone}.`,
  applicationName: BUSINESS.shortName,
  authors: [{ name: BUSINESS.owner }],
  generator: "Next.js",
  keywords: [
    "Phoenix HVAC",
    "Glendale HVAC",
    "Arizona AC repair",
    "commercial refrigeration Phoenix",
    "NATE certified HVAC",
    "AC repair near me",
    "Phoenix heating service",
    "mini split installation Phoenix",
    "duct cleaning Phoenix",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BUSINESS.siteUrl,
    siteName: BUSINESS.shortName,
    title: `${BUSINESS.shortName} — Phoenix HVAC & Refrigeration`,
    description: `Family-owned HVAC and refrigeration in the Greater Phoenix metro since ${BUSINESS.founded}. NATE-certified with a ${BUSINESS.warrantyYears}-year warranty.`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${BUSINESS.shortName} — Phoenix HVAC & Refrigeration`,
    description: `Family-owned HVAC and refrigeration in the Greater Phoenix metro since ${BUSINESS.founded}.`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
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
