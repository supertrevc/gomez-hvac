import type { MetadataRoute } from "next";
import { BUSINESS } from "@/lib/constants";
import { IS_INDEXABLE } from "@/lib/search-visibility.mjs";

export default function sitemap(): MetadataRoute.Sitemap {
  // A sitemap is a direct request to index every URL in it, so a prospect demo
  // publishes an empty one. Restored automatically by SITE_SEARCH_VISIBILITY=
  // public — see src/lib/search-visibility.mjs.
  if (!IS_INDEXABLE) return [];

  const lastModified = new Date();
  const base = BUSINESS.siteUrl;

  const routes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified, changeFrequency: "monthly", priority: 1.0 },
    { url: `${base}/services`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/about`, lastModified, changeFrequency: "yearly", priority: 0.7 },
    { url: `${base}/service-area`, lastModified, changeFrequency: "yearly", priority: 0.8 },
    { url: `${base}/contact`, lastModified, changeFrequency: "yearly", priority: 0.9 },
    {
      url: `${base}/es`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
      alternates: { languages: { "en-US": `${base}/`, "es-US": `${base}/es` } },
    },
    { url: `${base}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/terms`, lastModified, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/accessibility`, lastModified, changeFrequency: "yearly", priority: 0.2 },
  ];

  return routes;
}
