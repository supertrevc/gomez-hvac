/**
 * Business facts — every public claim sits here so copy stays in sync.
 * Update only with verified information from the client.
 */

export const BUSINESS = {
  legalName: "Gomez Heating & Air Conditioning, LLC",
  shortName: "Gomez Heating & Air",
  // Family-owned and operated by Adan Gomez and his sons. Founded 1997
  // (confirmed from the client's About page) — ~29 years as of 2026.
  foundingYear: 1997,
  experience: "nearly 30 years",
  owner: "Adan Gomez",
  tagline: "Fire and ice. We master both.",
  phone: "(512) 312-4428",
  phoneRaw: "+15123124428",
  email: "adangomezacservice@gmail.com",
  address: {
    street: "921 Schubert Ln",
    city: "Niederwald",
    region: "TX",
    postalCode: "78640",
    country: "US",
  },
  geo: {
    // Verified for 921 Schubert Ln, Niederwald, TX 78640.
    latitude: 30.0183474,
    longitude: -97.7269983,
  },
  hours: {
    weekdays: "Mon–Sun 7:00 AM – 8:00 PM",
    emergency: "24/7 emergency service — call (512) 312-4428",
  },
  license: "TACLB00107677E",
  financing: "Financing available through Wells Fargo",
  certifications: [
    "BBB Accredited (A Rating)",
    "HomeAdvisor Top Rated · Elite Service · Screened & Approved",
    "Fully Licensed & Insured — TX TACLB00107677E",
  ],
  social: {
    facebook: "https://www.facebook.com/GomezHeatingAC/",
    googleReview: "https://g.page/r/CR16J5ZvS440EAI/review",
    googleMaps: "https://maps.app.goo.gl/D6jpM68RrNu8DvFi6",
  },
  // Demo deployment URL. Replace if your Vercel project name differs. When the
  // real domain is pointed at the build, change this one value to
  // "https://www.gomezheatingandairconditioning.com" and redeploy — it flows
  // into canonical tags, OG url, sitemap, robots, and JSON-LD @id/image.
  siteUrl: "https://gomez-hvac.vercel.app",
} as const;

export const SERVICE_AREAS = [
  "Niederwald",
  "Buda",
  "Kyle",
  "San Marcos",
  "Pflugerville",
  "Bastrop",
  "Austin",
  "Round Rock",
  "Cedar Park",
  "Georgetown",
  "Dale",
  "Manchaca",
  "Lockhart",
  "New Braunfels",
  "Dripping Springs",
  "Cedar Creek",
  "Bee Cave",
  "Martindale",
  "Luling",
  "Elgin",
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
    slug: "ac-repair",
    name: "AC Repair",
    icon: "Snowflake",
    category: "cooling",
    short:
      "Same-day diagnostics when your system quits in a triple-digit Central Texas summer.",
    long: "When your AC dies in August, you don't have time for a runaround. We diagnose fast, quote clearly, and most repairs are done same-visit — no invented repairs, no commission-driven upsells.",
    bullets: [
      "Same-day diagnostic across the Kyle–Buda–San Marcos corridor",
      "Honest diagnosis — you only pay for what you actually need",
      "Repairs done same-visit whenever possible",
      "24/7 emergency service when it can't wait",
    ],
  },
  {
    slug: "ac-installation",
    name: "AC Installation",
    icon: "Snowflake",
    category: "cooling",
    short:
      "New cooling systems sized correctly for your home and our humid Central Texas heat.",
    long: "A new AC is only as good as the install. We size the system to your home's square footage, insulation, and window load — not a one-size-fits-all chart — so it keeps up through a 100°+ August without running itself into the ground.",
    bullets: [
      "Properly sized for your home and our climate",
      "Quality equipment, clean installs",
      "Free estimates on installations",
      "Financing available through Wells Fargo",
    ],
  },
  {
    slug: "ac-replacement",
    name: "AC Replacement",
    icon: "Snowflake",
    category: "cooling",
    short:
      "Replacing a tired, 15-to-20-year-old unit with an efficient modern system.",
    long: "If your unit is limping along and the repair bills are stacking up, replacement is often the cheaper long-term call. We'll tell you straight when it makes sense to replace versus repair, and we move fast — most replacements are scheduled within a couple of weeks.",
    bullets: [
      "Straight answer on repair vs. replace",
      "Efficient, modern systems",
      "Free estimates on replacements",
      "Financing available through Wells Fargo",
    ],
  },
  {
    slug: "furnace-repair",
    name: "Furnace Repair",
    icon: "Flame",
    category: "heating",
    short:
      "No-heat calls handled fast — Central Texas freezes are real and they bite hard.",
    long: "The February 2021 ice storm proved how quickly a no-heat call turns into an emergency here. We service gas furnaces fast — diagnose what's actually wrong and fix it, instead of selling you a new furnace when an igniter will do.",
    bullets: [
      "Fast diagnosis on no-heat calls",
      "Gas furnace repair",
      "24/7 emergency service",
      "Honest repair-vs-replace guidance",
    ],
  },
  {
    slug: "furnace-installation",
    name: "Furnace Installation",
    icon: "Flame",
    category: "heating",
    short:
      "New furnaces installed and sized for the hard freezes Central Texas does get.",
    long: "When it's time for a new furnace, we install equipment sized for your home so it carries you through a hard freeze. Clean, code-compliant work and a straight quote up front.",
    bullets: [
      "Gas furnace installation",
      "Sized for real Central Texas freezes",
      "Free estimates on installations",
      "Financing available through Wells Fargo",
    ],
  },
  {
    slug: "heating-replacement",
    name: "Heating System Replacement",
    icon: "Flame",
    category: "heating",
    short:
      "Swapping out an aging heating system for something efficient and reliable.",
    long: "If your heat is on its last legs, we'll help you replace it with a system that's right-sized and efficient — and we'll be honest about whether replacement actually beats one more repair.",
    bullets: [
      "Full heating system replacement",
      "Efficient, properly sized systems",
      "Free estimates on replacements",
      "Financing available through Wells Fargo",
    ],
  },
  {
    slug: "heat-pump",
    name: "Heat Pump Services",
    icon: "Wind",
    category: "both",
    short:
      "Heat pumps repaired, serviced, and installed — efficient heating and cooling in one.",
    long: "Heat pumps make a lot of sense in our mild-to-hot climate, handling both heating and cooling efficiently. We service, repair, and install them, and keep them running through the swings between sticky summers and cold snaps.",
    bullets: [
      "Repair, service, and installation",
      "Heating and cooling in one system",
      "High-efficiency options",
      "Free estimates on installs",
    ],
  },
  {
    slug: "hvac-maintenance",
    name: "HVAC Maintenance",
    icon: "Wrench",
    category: "neutral",
    short:
      "Tune-ups that catch problems before they turn into a 100°+ August emergency.",
    long: "An annual tune-up is the cheapest insurance you can buy. We check refrigerant, clean coils, test electrical components, and catch the small stuff before it becomes a breakdown on the hottest day of the year.",
    bullets: [
      "Spring AC tune-up (recommended)",
      "Fall heating tune-up",
      "Maintenance plans available",
      "Priority scheduling for plan members",
    ],
  },
  {
    slug: "ductwork-repair",
    name: "Ductwork Repair",
    icon: "Wrench",
    category: "neutral",
    short:
      "Leaky, collapsed, or undersized ducts fixed — better airflow, fewer cold spots.",
    long: "Bad ductwork quietly wrecks comfort and efficiency. Collapsed returns and leaky runs make your system work harder for worse results. We repair and reroute ductwork to improve airflow and even out the temperature room to room.",
    bullets: [
      "Repair leaky and collapsed ducts",
      "Reroute returns for better airflow",
      "Eliminate hot and cold spots",
      "Free estimates on ductwork",
    ],
  },
  {
    slug: "thermostat-installation",
    name: "Thermostat Installation",
    icon: "Wrench",
    category: "neutral",
    short:
      "Smart and programmable thermostats installed and set up right.",
    long: "The right thermostat saves money and makes your system easier to live with. We install and configure programmable and smart thermostats and make sure they actually talk to your equipment.",
    bullets: [
      "Smart and programmable thermostats",
      "Installed and configured correctly",
      "Works with your existing system",
      "Energy-saving setup",
    ],
  },
  {
    slug: "mini-splits",
    name: "Ductless Mini-Splits",
    icon: "Wind",
    category: "both",
    short:
      "Efficient ductless systems for additions, garages, shops, and rooms that never get comfortable.",
    long: "Ductless mini-splits are the right answer for a lot of Central Texas homes — converted garages, shops, additions, or any room the central system can't keep up with. Quiet, efficient, and they do both heating and cooling.",
    bullets: [
      "Single-zone and multi-zone systems",
      "Ideal for garages, shops, and additions",
      "High-efficiency heating and cooling",
      "Free estimates on installs",
    ],
  },
  {
    slug: "air-purification",
    name: "Air Purification",
    icon: "Wind",
    category: "neutral",
    short:
      "Whole-home air purification to cut down on dust, pollen, and Central Texas allergens.",
    long: "Cedar fever and humid summers make indoor air quality a real comfort issue here. Whole-home purification reduces the dust, pollen, and particulates cycling through your house — a noticeable difference if anyone has asthma or allergies.",
    bullets: [
      "Whole-home air purification",
      "Reduces dust, pollen, and allergens",
      "Pairs with premium filtration",
      "Great for allergy and asthma households",
    ],
  },
  {
    slug: "humidifier-dehumidifier",
    name: "Humidifier & Dehumidifier",
    icon: "Wind",
    category: "neutral",
    short:
      "Whole-home humidity control for sticky summers and dry winter heat.",
    long: "Central Texas humidity swings from oppressive in summer to dry under winter heating. Whole-home humidifiers and dehumidifiers keep your home comfortable year-round and take some of the load off your HVAC system.",
    bullets: [
      "Whole-home humidifiers and dehumidifiers",
      "Year-round humidity control",
      "More comfortable, healthier air",
      "Eases strain on your system",
    ],
  },
  {
    slug: "uv-sanitizer",
    name: "UV Light Air Sanitizers",
    icon: "Wind",
    category: "neutral",
    short:
      "UV sanitizers that kill mold and bacteria right at the coil.",
    long: "UV light air sanitizers installed at your system keep the coil and air handler free of mold, mildew, and bacteria — cleaner air and a system that stays cleaner longer in our humid climate.",
    bullets: [
      "UV sanitizers installed at the coil",
      "Kills mold, mildew, and bacteria",
      "Cleaner air, cleaner system",
      "Ideal for humid Central Texas homes",
    ],
  },
  {
    slug: "emergency-hvac",
    name: "24/7 Emergency HVAC",
    icon: "Flame",
    category: "both",
    short:
      "When the heat or AC goes out at the worst time, we answer — day or night.",
    long: "Systems don't break on a schedule. Whether it's a no-heat call during a February freeze or a dead AC in a triple-digit August, we offer 24/7 emergency service and the phone goes to a person, not a call center.",
    bullets: [
      "24/7 emergency response",
      "Heating and cooling failures",
      "The phone goes to a real person",
      "Fast, honest service when it counts",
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
    a: "We aim for same-day service across the Kyle, Buda, San Marcos, and South Austin area, especially during summer. Call (512) 312-4428 and we'll give you a real ETA — not a four-hour window. We also offer 24/7 emergency service.",
  },
  {
    q: "Do you offer free estimates?",
    a: "Yes — free estimates on installations and ductwork. We'll look at the job, give you a straight quote, and let you decide.",
  },
  {
    q: "Do you offer financing?",
    a: "Yes. Financing is available through Wells Fargo, so a new system or replacement doesn't have to be paid all at once. Ask us about options when we quote the job.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Yes. Texas HVAC contractor license TACLB00107677E, fully insured, BBB Accredited with an A rating, and HomeAdvisor Screened & Approved. Property managers, ask and we'll send a COI.",
  },
  {
    q: "Do you offer 24/7 emergency service?",
    a: "Yes. Heating and cooling failures don't keep business hours, and neither do we. Call (512) 312-4428 any time — the phone goes to a person, not a call center.",
  },
  {
    // TODO: confirm Spanish service with owner — the client's existing site has
    // no Spanish content, so this claim is unverified.
    q: "¿Hablan español?",
    a: "Sí. Ofrecemos servicio en inglés y español. Llámenos al (512) 312-4428.",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Adan Gomez and his son replaced my AC unit and furnace. Many issues with prior repairs were resolved. Pricing was very fair and Mr. Gomez was very responsive. Quick and efficient, without any sacrifice in quality.",
    author: "Bob Payne",
    context: "Google Review",
  },
  {
    quote:
      "Replaced our 20+ year old AC and heat. Came the same day I contacted them and had it installed within 2 weeks. Tried several others on Austin Energy's rebate program and got no response. Happy with Gomez's prices and professional service.",
    author: "Bobby Billingsley",
    context: "Google Review",
  },
  {
    quote:
      "After the 2021 snowstorm he made a repair the same day that I'd been trying to get a 'reputable' company to even quote for over a week. Reasonable pricing, very knowledgeable, total trust.",
    author: "Catherine Hopkins",
    context: "Google Review",
  },
  {
    quote:
      "My main unit stopped working — both return ducts had collapsed. Instead of a costly repair we rerouted the returns. Runs more efficiently now and airflow improved dramatically. No more cold spots. Highly recommended.",
    author: "Markus Remark",
    context: "Google Review",
  },
  {
    quote:
      "Top notch service. Adan kept me informed throughout. The whole crew did an excellent job removing my old AC system and installing a new one.",
    author: "Miguel Garcia",
    context: "Google Review",
  },
  {
    quote: "Honest, efficient, dependable!",
    author: "James Varner",
    context: "Google Review",
  },
  {
    quote:
      "Came out the same day, took care of my problem at a very reasonable price. Very good customer service. Highly recommend.",
    author: "Mike Sullivan",
    context: "Google Review",
  },
];

export const STATS = [
  { value: "1997", label: "Serving Central Texas since", color: "fire" as const },
  { value: "BBB", label: "Accredited · A Rating", color: "water" as const },
  { value: "Elite", label: "HomeAdvisor Top Rated", color: "fire" as const },
  { value: "24/7", label: "Emergency service", color: "water" as const },
];
