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
      "Family-owned HVAC and commercial refrigeration in the Greater Phoenix metro. NATE-certified, licensed, and bonded with a 3-year warranty on installs.",
    image: `${BUSINESS.siteUrl}/logo.png`,
    logo: `${BUSINESS.siteUrl}/logo.png`,
    url: BUSINESS.siteUrl,
    telephone: BUSINESS.phoneRaw,
    email: BUSINESS.email,
    foundingDate: String(BUSINESS.founded),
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
      containedInPlace: { "@type": "State", name: "Arizona" },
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
        ],
        opens: "07:00",
        closes: "19:00",
      },
    ],
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "Certification",
        name: "NATE Certified",
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "License",
        name: `Arizona ROC ${BUSINESS.licenses.rocDual}`,
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "License",
        name: `Arizona ROC ${BUSINESS.licenses.rocCommercial}`,
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "License",
        name: `Arizona ROC ${BUSINESS.licenses.rocResidential}`,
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
