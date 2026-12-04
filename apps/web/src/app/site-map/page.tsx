import { toTitleCase } from "@/lib/title-case";
import type { Metadata } from "next";
import Link from "next/link";
import { PageDirectory } from "@/components/page-directory";
import { ROUTES } from "@/content";

export const metadata: Metadata = {
  title: "Explore All Pages",
  description: "Every BookACall.gg page in one place. Filter by section or search by name.",
  alternates: { canonical: "/site-map" },
};

export default function SiteMapPage() {
  const groups = [...new Set(ROUTES.map((r) => r.category))].map((name) => ({
    name,
    pages: ROUTES.filter((r) => r.category === name).map((r) => ({ href: r.path, title: toTitleCase(r.title) })),
  }));
  return (
    <>
      <header className="dir-hero">
        <div className="dir-wrap">
          <nav aria-label="Breadcrumb" className="flex gap-3 text-sm text-muted">
            <Link href="/" className="hover:text-ink">Home</Link><span aria-hidden>›</span>
            <span aria-current="page" className="font-semibold text-ink">Explore All Pages</span>
          </nav>
          <p className="dir-badge">Directory</p>
          <h1>Every Page, In One Place</h1>
          <p className="mt-5 max-w-[40rem] text-lg leading-relaxed">{ROUTES.length} pages across {groups.length} sections. Filter by section, or type to find a page by name.</p>
        </div>
      </header>
      <PageDirectory groups={groups} />
    </>
  );
}
