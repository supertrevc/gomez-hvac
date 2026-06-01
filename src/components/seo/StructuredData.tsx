import { BUSINESS, SERVICE_AREAS, SERVICES, FAQS } from "@/lib/constants";

/**
 * JSON-LD structured data for LocalBusiness (HVACBusiness subtype).
 * Render in the root layout so it's present on every page.
 */
export function LocalBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "@id": `${BUSINESS.siteUrl}#business`,
    name: BUSINESS.legalName,
    alternateName: BUSINESS.shortName,
    description:
      "Family-owned HVAC and commercial refrigeration serving Central Texas — Niederwald, Kyle, Buda, San Marcos, and South Austin. Licensed and insured (TX TACLB00107677E).",
    image: `${BUSINESS.siteUrl}/Gomez-Heating-and-Air-Conditioning-LLC-Logo.png`,
    logo: `${BUSINESS.siteUrl}/Gomez-Heating-and-Air-Conditioning-LLC-Logo.png`,
    url: BUSINESS.siteUrl,
    telephone: BUSINESS.phoneRaw,
    email: BUSINESS.email,
    foundingDate: String(BUSINESS.foundingYear),
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.address.street,
      addressLocality: BUSINESS.address.city,
      addressRegion: BUSINESS.address.region,
      postalCode: BUSINESS.address.postalCode,
      addressCountry: BUSINESS.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.geo.latitude,
      longitude: BUSINESS.geo.longitude,
    },
    areaServed: SERVICE_AREAS.map((city) => ({
      "@type": "City",
      name: city,
      containedInPlace: { "@type": "State", name: "Texas" },
    })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "07:00",
        closes: "20:00",
      },
    ],
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "License",
        name: `Texas HVAC License ${BUSINESS.license}`,
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "HVAC & Refrigeration Services",
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.name,
          description: s.short,
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function FaqJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

interface BreadcrumbItem {
  name: string;
  url: string;
}

export function BreadcrumbJsonLd({ items }: { items: BreadcrumbItem[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
