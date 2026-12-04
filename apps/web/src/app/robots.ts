import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/application/dashboard-entry", "/company-admin", "/super-admin", "/booking"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
