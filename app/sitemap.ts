import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Public pages only. Dashboard and Map are account tools (noindex); /lite is noindex.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "hourly", priority: 1 },
    { url: `${SITE_URL}/report`, lastModified: now, changeFrequency: "hourly", priority: 0.9 },
    { url: `${SITE_URL}/flows`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/hatches`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/guide`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/conditions`, lastModified: now, changeFrequency: "hourly", priority: 0.6 },
    { url: `${SITE_URL}/pricing`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/terms`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/eula`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
