import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Open to every crawler, AI assistants included, so the site can be found and cited.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
