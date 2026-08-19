import { ROBOTS_TAG } from "./src/lib/search-visibility.mjs";

const securityHeaders = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: https:",
      "font-src 'self' data:",
      "frame-src 'self' https://www.google.com https://maps.google.com",
      "connect-src 'self' https://www.google-analytics.com",
    ].join("; "),
  },
];


/**
 * Sent on every response while this is a private prospect demo — see
 * src/lib/search-visibility.mjs. The <meta name="robots"> tag in the root
 * layout only covers rendered HTML; this covers the rest of the origin (API
 * routes, sitemap.xml, optimized images, anything in /public).
 * Empty once SITE_SEARCH_VISIBILITY=public.
 */
const robotsHeaders = ROBOTS_TAG
  ? [{ key: "X-Robots-Tag", value: ROBOTS_TAG }]
  : [];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Silence "multiple lockfiles" warning — this is the project root.
  outputFileTracingRoot: new URL(".", import.meta.url).pathname,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [...securityHeaders, ...robotsHeaders],
      },
    ];
  },
};

export default nextConfig;
