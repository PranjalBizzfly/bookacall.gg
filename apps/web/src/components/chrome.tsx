import { toTitleCase } from "@/lib/title-case";
import { MobileMenu } from "./mobile-menu";
import Link from "next/link";
import { titleFor } from "@/content";
import { ROUTES } from "@/content/inventory";
import { COMPANY_GROUPS } from "@/content/inventory-company";
import { ThemeToggle } from "./theme-toggle";
import { NavLink, NavSearch } from "./nav-tools";

type Column = [heading: string, links: string[], all?: string];

const inCategory = (category: string) => ROUTES.filter((r) => r.category === category).map((r) => r.path);
const column = (category: string, all: string, count = 6): Column => [category, inCategory(category).slice(0, count), all];

const MENU: { label: string; href: string; note: string; cols: Column[] }[] = [
  { label: "Product", href: "/marketing/product-overview", note: "What BookACall is and how a booking works.", cols: [
    ["Overview", ["/marketing/product-overview", "/marketing/how-bookacall-works", "/marketing/benefits", "/marketing/product-tour", "/marketing/interactive-product-demo"]],
    column("Features", "/marketing/features-overview"),
    column("Scheduling", "/scheduling/calendar-scheduling"),
    column("Payments", "/payments/consultation-payments"),
  ] },
  { label: "Solutions", href: "/marketing/use-cases", note: "For individuals, teams and companies.", cols: [
    ["Who It's For", ["/marketing/bookacall-for-businesses", "/marketing/bookacall-for-professionals", "/marketing/use-cases", "/marketing/customer-booking-experience", "/marketing/consultant-experience"]],
    column("Solutions", "/marketing/use-cases"),
    column("Business", "/business/company-management"),
  ] },
  { label: "Resources", href: "/resources", note: "Guides, integrations and help.", cols: [
    column("Resources", "/resources"),
    column("Integrations", "/integrations/integrations-overview"),
    column("Trust & Support", "/trust-and-support/help-center"),
  ] },
  { label: "Company", href: "/marketing/about-bookacall", note: "About the product and how to reach us.", cols: [
    ["About", ["/marketing/about-bookacall", "/marketing/why-bookacall", "/marketing/benefits", "/marketing/contact-us"]],
    ["Platform", ["/marketing/paid-consultation-platform", "/marketing/calendar-booking-platform", "/marketing/meeting-scheduling-platform", "/marketing/consultation-monetization", "/marketing/online-booking-software"]],
  ] },
];

// Each page belongs to one header menu, so exactly one is highlighted. A listed page goes to its menu, others by category.
const BY_CATEGORY: Record<string, string> = {
  Marketing: "Product", Features: "Product", Scheduling: "Product", Payments: "Product", Pricing: "Product", Application: "Product",
  Solutions: "Solutions", Business: "Solutions",
  Resources: "Resources", Integrations: "Resources", "Trust & Support": "Resources", Library: "Resources", Support: "Resources",
};
const menuOf = (path: string, category: string) =>
  MENU.find((m) => m.href === path)?.label ?? MENU.find((m) => m.cols.some(([, links]) => links.includes(path)))?.label ?? BY_CATEGORY[category] ?? "Company";
const pathsOf = (label: string) => ROUTES.filter((r) => r.path !== "/" && menuOf(r.path, r.category) === label).map((r) => r.path);

const Logo = () => (
  <>
    <span aria-hidden className="grid size-9 place-items-center rounded-xl bg-accent font-display font-extrabold text-accent-ink transition-transform duration-300 group-hover:scale-110">B</span>
    <span className="font-display text-lg font-extrabold tracking-tight">BookACall<span className="text-accent">.gg</span></span>
  </>
);

const Links = ({ links }: { links: readonly string[] }) => (
  <ul>{links.map((href) => <li key={href}><Link href={href}>{titleFor(href)}</Link></li>)}</ul>
);

export function Navbar() {
  return (
    <header className="site-header">
      <nav aria-label="Main" className="nav-wrap">
        <Link href="/" className="group flex shrink-0 items-center gap-2.5"><Logo /></Link>
        <ul className="nav">
          <li><NavLink href="/">Home</NavLink></li>
          {MENU.map(({ label, href, note, cols }) => (
            <li key={label} className="mega-host">
              <NavLink href={href} paths={pathsOf(label)}>{label} <span aria-hidden className="caret" /></NavLink>
              <div className="mega">
                <div className="mega-cols" style={{ gridTemplateColumns: `repeat(${cols.length}, minmax(0, 1fr))` }}>
                  {cols.map(([heading, links, all]) => (
                    <div key={heading} className="mg">
                      <p>{toTitleCase(heading)}</p>
                      <Links links={links} />
                      {all && <Link href={all} className="mg-all">View more →</Link>}
                    </div>
                  ))}
                </div>
                <div className="mega-foot"><span>{note}</span><Link href={href}>{label} →</Link></div>
              </div>
            </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-2">
          <NavSearch pages={ROUTES.map((r) => ({ href: r.path, title: titleFor(r.path) }))} />
          <ThemeToggle />
          <Link href="/marketing/contact-us" className="nav-link max-xl:!hidden">Contact Us</Link>
          <Link href="/application/login" className="nav-pill px-5 max-sm:!hidden">Sign In</Link>
          <Link href="/marketing/contact-us" className="btn nav-cta">Talk To Sales <span aria-hidden className="btn-arrow">→</span></Link>
          <MobileMenu groups={MENU.map(({ label, cols }) => ({ label, links: [...new Set(cols.flatMap(([, links]) => links))].map((href) => ({ href, title: titleFor(href) })) }))} />
        </div>
      </nav>
    </header>
  );
}

const FOOTER_COLUMNS = ["Features", "Solutions", "Business", "Scheduling", "Payments", "Integrations", "Pricing", "Trust & Support", "Resources", "Marketing"];

// Pages that already existed and belong in these columns.
const EXISTING: Record<string, string[]> = { "About Us": ["/marketing/about-bookacall"], Contact: ["/marketing/contact-us"] };
const COMPANY_COLUMNS = [...new Set(COMPANY_GROUPS.map(([, category]) => category))]
  .map((category) => [category, [...(EXISTING[category] ?? []), ...inCategory(category)]] as const);

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="foot-tab"><span>One Link. Paid Time.</span></div>
      <div className="foot-main">
        <div className="foot-brand">
          <Link href="/" className="group flex items-center gap-2.5 text-white"><Logo /></Link>
          <p className="mt-5 max-w-[46ch] leading-relaxed text-[#c3c9d6]">Services, available times, payment and meeting details in one flow, for individuals and companies.</p>
        </div>
        <div className="foot-flow">
          {FOOTER_COLUMNS.map((category) => (
            <nav key={category} aria-label={category} className="foot-col">
              <p>{toTitleCase(category)}</p>
              <Links links={inCategory(category).filter((p) => p !== "/" && p !== "/marketing/about-bookacall").slice(0, 8)} />
            </nav>
          ))}
        </div>
      </div>
      <div className="foot-company">
        <div className="foot-flow">
          {COMPANY_COLUMNS.map(([category, links]) => (
            <nav key={category} aria-label={category} className="foot-col">
              <p>{toTitleCase(category)}</p>
              <Links links={links} />
            </nav>
          ))}
        </div>
      </div>
      <div className="foot-bottom">
        <p>BookACall.gg is in development. Features describe the product being built and are not yet available for purchase.</p>
      </div>
    </footer>
  );
}
