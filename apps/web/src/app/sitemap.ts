import type { MetadataRoute } from "next";
import { LIVE_ROUTES, SITE_URL } from "@/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...LIVE_ROUTES.filter((r) => r.category !== "Application").map((r) => r.path), "/site-map"];
  return paths.map((path) => ({ url: SITE_URL + (path === "/" ? "" : path) }));
}
