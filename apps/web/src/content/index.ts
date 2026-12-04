import { toTitleCase } from "../lib/title-case.ts";
import { ROUTES } from "./inventory.ts";
import type { PageContent } from "./types.ts";
import marketing from "./marketing.ts";
import featuresA from "./features-a.ts";
import featuresB from "./features-b.ts";
import solutionsA from "./solutions-a.ts";
import solutionsB from "./solutions-b.ts";
import business from "./business.ts";
import scheduling from "./scheduling.ts";
import payments from "./payments.ts";
import integrations from "./integrations.ts";
import pricing from "./pricing.ts";
import trust from "./trust.ts";
import resources from "./resources.ts";
import application from "./application.ts";
import companyA from "./company-a.ts";
import companyB from "./company-b.ts";
import companyC from "./company-c.ts";
import companyD from "./company-d.ts";
import ecosystemA from "./ecosystem-a.ts";
import ecosystemB from "./ecosystem-b.ts";
import deals from "./deals.ts";

export { ROUTES };
export const PAGES: Record<string, PageContent> = {
  ...marketing, ...featuresA, ...featuresB, ...solutionsA, ...solutionsB, ...business,
  ...scheduling, ...payments, ...integrations, ...pricing, ...trust, ...resources, ...application,
  ...companyA, ...companyB, ...companyC, ...companyD, ...ecosystemA, ...ecosystemB, ...deals,
};

/** Routes that are built. The home page has its own component. */
export const LIVE_ROUTES = ROUTES.filter((r) => r.path === "/" || r.path in PAGES);
export const titleFor = (path: string) => toTitleCase(ROUTES.find((r) => r.path === path)?.title ?? path);
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
