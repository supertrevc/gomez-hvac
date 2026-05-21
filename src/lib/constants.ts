/**
 * Business facts — every public claim sits here so copy stays in sync.
 * Update only with verified information from Adam.
 */

export const BUSINESS = {
  legalName: "Insane Air AZ LLC",
  shortName: "Insane Air AZ",
  founded: 2014,
  owner: "Adam Dorris",
  tagline: "Fire and ice. We master both.",
  phone: "(602) 413-5693",
  phoneRaw: "+16024135693",
  email: "insaneairaz@gmail.com",
  address: {
    street: "4929 W Park View Ln",
    city: "Glendale",
    region: "AZ",
    postalCode: "85310",
    country: "US",
  },
  geo: {
    // [PLACEHOLDER: replace with verified lat/long for 4929 W Park View Ln, Glendale, AZ 85310]
    latitude: 33.6692,
    longitude: -112.1668,
  },
  hours: {
    // [PLACEHOLDER: confirm with Adam — Yelp lists Mon–Sat; confirm 24/7 emergency line]
    weekdays: "Mon–Sat 7:00 AM – 7:00 PM",
    emergency: "24/7 emergency line — call (602) 413-5693",
  },
  warrantyYears: 3,
  licenses: {
    rocDual: "290081",
    rocCommercial: "255978",
    rocResidential: "147748",
  },
  certifications: ["NATE Certified", "Licensed & Bonded", "AZ ROC #290081"],
  // Vercel preview deploy — swap to the real domain once Adam picks one
  siteUrl: "https://insane-air-az.vercel.app",
} as const;

export const SERVICE_AREAS = [
  "Phoenix",
  "Glendale",
  "Peoria",
  "Surprise",
  "Sun City",
  "Scottsdale",
  "Tempe",
  "Mesa",
  "Chandler",
  "Avondale",
  "Goodyear",
  "Litchfield Park",
  "Buckeye",
] as const;

export type ServiceCategory = "cooling" | "heating" | "both" | "neutral";

export interface Service {
  slug: string;
  name: string;
  icon: string;
  category: ServiceCategory;
  short: string;
  long: string;
  bullets: string[];
}

export const SERVICES: Service[] = [
  {
    slug: "residential-hvac",
    name: "Residential AC Repair & Install",
    icon: "Snowflake",
    category: "cooling",
    short:
      "Same-day service for Phoenix homeowners. New units sized correctly for your square footage and our climate.",
    long: "When your AC dies in July, you don't have time for a runaround. We diagnose fast, quote clearly, and most repairs are done same-visit. New installs are sized to your home and the Arizona climate — not a one-size-fits-all chart from a sales rep.",
    bullets: [
      "Same-day diagnostic in most of the Phoenix metro",
      "Repair, replace, or upgrade — we tell you which makes sense",
      "Commercial-grade parts specced for AZ heat",
      "3-year warranty on parts and workmanship",
    ],
  },
  {
    slug: "commercial-hvac",
    name: "Commercial HVAC",
    icon: "Building2",
    category: "cooling",
    short:
      "Property managers, HOAs, and small businesses: we keep your tenants and customers cool.",
    long: "Rooftop units, multi-tenant buildings, retail, light industrial — we handle the systems that keep your business running. Predictable response times, clean documentation for your records, and direct billing options for property managers and HOAs.",
    bullets: [
      "RTUs, split systems, package units",
      "Service agreements available for portfolios",
      "Clean invoicing and documentation for property managers",
      "Emergency response for after-hours system failures",
    ],
  },
  {
    slug: "commercial-refrigeration",
    name: "Commercial Refrigeration",
    icon: "Refrigerator",
    category: "cooling",
    short:
      "Walk-ins, reach-ins, and ice machines. We over-build for restaurants and convenience stores that can't afford downtime.",
    long: "Refrigeration failures cost you product, fast. We work on walk-in coolers, freezers, reach-ins, prep tables, and commercial ice machines — and we stock the right parts so we're not waiting three days on a delivery while your inventory melts.",
    bullets: [
      "Walk-in coolers and freezers",
      "Reach-ins, prep tables, display cases",
      "Commercial ice machine service and install",
      "Preventive maintenance plans available",
    ],
  },
  {
    slug: "heating",
    name: "Heating & Furnace Service",
    icon: "Flame",
    category: "heating",
    short:
      "Heat pumps, furnaces, and dual-fuel systems serviced and installed. Yes, Phoenix gets cold too.",
    long: "January nights in the Valley dip into the 30s, and a no-heat call at 2 AM is no joke. We service gas furnaces, heat pumps, and dual-fuel systems — diagnose what's actually wrong, and don't sell you a new furnace when an igniter will do.",
    bullets: [
      "Gas furnace repair and replacement",
      "Heat pump service and install",
      "Dual-fuel systems",
      "Fall tune-ups to catch problems before winter",
    ],
  },
  {
    slug: "mini-splits",
    name: "Heat Pumps & Mini Splits",
    icon: "Wind",
    category: "both",
    short:
      "Modern, efficient systems for additions, garages, and homes without ductwork.",
    long: "Ductless mini-splits are the right answer for a lot of Arizona homes — converted garages, casitas, additions, or any room the central system can't keep up with. Quiet, efficient, and they do both heating and cooling.",
    bullets: [
      "Single-zone and multi-zone systems",
      "Ideal for garages, casitas, and additions",
      "High SEER efficiency ratings",
      "Heating and cooling in one unit",
    ],
  },
  {
    slug: "duct-cleaning",
    name: "Duct Cleaning & Indoor Air Quality",
    icon: "Wind",
    category: "neutral",
    short:
      "Clean ducts, better airflow, fewer allergens. Worth it after monsoon dust.",
    long: "After a few monsoon seasons, your ducts can hold a surprising amount of dust and debris. Cleaner ducts mean better airflow, lower energy bills, and fewer allergens cycling through your home — especially important if anyone in the house has asthma or allergies.",
    bullets: [
      "Full residential duct cleaning",
      "Dryer vent cleaning",
      "UV light air purification add-ons",
      "Premium filtration upgrades",
    ],
  },
  {
    slug: "maintenance",
    name: "Tune-Ups & Maintenance Plans",
    icon: "Wrench",
    category: "neutral",
    short:
      "Catch problems before they're emergencies. Recommended every spring.",
    long: "An annual tune-up is the cheapest insurance you can buy. We check refrigerant, clean coils, test electrical components, and catch the things that turn into 115° emergencies. Maintenance plan customers get priority scheduling.",
    bullets: [
      "Spring AC tune-up (recommended)",
      "Fall heating tune-up",
      "Annual and bi-annual maintenance plans",
      "Priority scheduling for plan members",
    ],
  },
];

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/service-area", label: "Service Area" },
  { href: "/contact", label: "Contact" },
] as const;

export const FAQS = [
  {
    q: "How fast can you get here?",
    a: "We aim for same-day service across the Phoenix metro, especially during summer. Call (602) 413-5693 and we'll give you a real ETA — not a four-hour window.",
  },
  {
    q: "Do you charge for estimates?",
    a: "[PLACEHOLDER: confirm with Adam. Suggested copy: \"Estimates on new installs and replacements are free. For diagnostics on existing systems, we charge a standard service-call fee that's applied toward the repair if you move forward with us.\"]",
  },
  {
    q: "What does your 3-year warranty cover?",
    a: "Parts and workmanship on installations. If something we installed fails within 3 years, we come back and make it right — no fine print, no \"that part isn't covered.\" Repairs carry a shorter parts warranty per the manufacturer.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Yes. AZ ROC #290081 (Dual), #255978 (Commercial), and #147748 (Residential). Fully bonded and insured. Proof of insurance available on request — property managers, ask and we'll send a COI.",
  },
  {
    q: "Do you work with home warranty companies?",
    a: "Yes — and many of our customers prefer to call us directly even when they have a warranty plan, because the response is faster and there's no third-party scheduling delay. We can bill the warranty company on your behalf in most cases.",
  },
  {
    q: "Do you service commercial refrigeration?",
    a: "Yes. Walk-in coolers, freezers, reach-ins, prep tables, and ice machines for restaurants, convenience stores, and apartment complexes. We stock common parts so we're not waiting three days on a delivery while your inventory thaws.",
  },
  {
    q: "¿Hablan español?",
    a: "[PLACEHOLDER: confirm with Adam — recommended to advertise Spanish-language service if any team member speaks it]",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Adam was prompt, professional, honest, hard working and communicative; what more can you ask for? Insane Air was the best I've ever used.",
    author: "Yelp reviewer",
    context: "Residential customer",
  },
  {
    quote:
      "Thank goodness for Adam! He fixed the problem and even cleaned up the shoddy work done by previous contractors. Never have I received such excellent customer service from a contractor.",
    author: "BuildZoom reviewer",
    context: "Residential repair",
  },
  {
    quote:
      "We've used Insane Air AZ for years for apartment buildings. Exceptional, knowledgeable, efficient, affordable.",
    author: "Property manager",
    context: "Commercial client",
  },
];

export const STATS = [
  { value: "2014", label: "Family-owned since", color: "fire" as const },
  { value: "3 Years", label: "Warranty on every install", color: "water" as const },
  { value: "NATE", label: "Certified technicians", color: "fire" as const },
  { value: "Top 1%", label: "Of all AZ licensed contractors", color: "water" as const },
];
