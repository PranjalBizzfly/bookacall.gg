import { toTitleCase } from "@/lib/title-case";
import { HeroMock } from "@/components/hero-mock";
import { Faq } from "@/components/faq";
import { ContactForm } from "@/components/contact-form";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd, SectionView } from "@/components/sections";
import { SlotPicker } from "@/components/slot-picker";
import { PAGES, ROUTES, SITE_URL, titleFor } from "@/content";

type Props = { params: Promise<{ slug: string[] }> };

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(PAGES).map((p) => ({ slug: p.slice(1).split("/") }));

const resolve = async (params: Props["params"]) => {
  const path = `/${(await params).slug.join("/")}`;
  const page = PAGES[path];
  if (!page) notFound();
  return { path, page };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { path, page: { title: name, description } } = await resolve(params);
  const title = toTitleCase(name);
  return {
    title, description,
    robots: ROUTES.find((r) => r.path === path)?.category === "Application" ? { index: false } : undefined,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website", siteName: "BookACall.gg" },
    twitter: { card: "summary", title, description },
  };
}

export default async function ContentPage({ params }: Props) {
  const { path, page } = await resolve(params);
  const category = ROUTES.find((r) => r.path === path)!.category;
  const siblings = ROUTES.filter((r) => r.category === category && r.path !== path && r.path in PAGES);
  // The section is the page that lives at this page's parent address, when there is one.
  const section = ROUTES.find((r) => r.path === path.slice(0, path.lastIndexOf("/")));
  const hasForm = path === "/marketing/contact-us" || path.startsWith("/contact/") || path === "/support/contact-support";
  return (
    <article className="wrap">
      <nav aria-label="Breadcrumb" className="pt-6 text-sm text-muted">
        <Link href="/" className="hover:text-ink">Home</Link>{section ? <> / <Link href={section.path} className="hover:text-ink">{titleFor(section.path)}</Link></> : path.lastIndexOf("/") > 0 && <> / <span>{toTitleCase(category)}</span></>} / <span aria-current="page">{titleFor(path)}</span>
      </nav>
      <header className="hero rise relative my-6 overflow-hidden rounded-3xl border border-line bg-linear-to-br from-tint to-surface px-5 py-10 sm:px-10 sm:py-14">
        <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 opacity-45" />
        <div className="relative">
          <p className="pill mb-5">{toTitleCase(category)}</p>
          <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">{toTitleCase(page.heading)}</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">{page.lead}</p>
        </div>
        <HeroMock path={path} title={titleFor(path)} page={page} />
      </header>
      {page.notice && <p role="note" className="card mb-6 max-w-2xl border-accent bg-soft text-sm">{page.notice}</p>}
      {path === "/marketing/interactive-product-demo" && <SlotPicker />}
      {hasForm && <ContactForm />}
      {page.sections.map((s) => <SectionView key={s.heading} s={s} />)}
      {page.faqs && (
        <section className="mx-auto max-w-3xl py-10 text-center">
          <h2 className="text-2xl font-extrabold">Questions</h2>
          <Faq items={page.faqs} />
          <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: page.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />
        </section>
      )}
      <aside className="card mt-10 bg-soft">
        <h2 className="font-semibold">Continue Reading</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {page.related.map((href, i) => <Link key={href} href={href} className={i === 0 ? "btn" : "btn-quiet"}>{titleFor(href)}</Link>)}
        </div>
      </aside>
      <nav aria-label={`More in ${category}`} className="mt-10">
        <h2 className="font-semibold">{toTitleCase(`More in ${category}`)}</h2>
        <ul className="mt-4 grid gap-x-6 gap-y-2 text-sm text-muted sm:grid-cols-2 lg:grid-cols-3">
          {siblings.map((r) => <li key={r.path}><Link href={r.path} className="hover:text-ink">{titleFor(r.path)}</Link></li>)}
        </ul>
      </nav>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        ...[section?.path, path].filter((p) => p !== undefined).map((p, i) => ({ "@type": "ListItem", position: i + 2, name: titleFor(p), item: SITE_URL + p })),
      ] }} />
    </article>
  );
}
