import { toTitleCase } from "@/lib/title-case";
import { Faq } from "@/components/faq";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { BlurWords, Count, Ticker, Typed, WordRotator } from "@/components/motion";
import { DashboardPreview, HeroLinkBar, RoleExplorer } from "@/components/home-interactive";
import { JsonLd } from "@/components/sections";
import { SlotPicker } from "@/components/slot-picker";
import { Tabs } from "@/components/tabs";
import { SITE_URL } from "@/content";

const title = "BookACall.gg | Paid Consultation Booking";
const description = "Share one link. Visitors choose a service and time, pay, and receive the meeting details. Built for founders, consultants and teams.";

export const metadata: Metadata = {
  title: { absolute: title }, description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", type: "website", siteName: "BookACall.gg" },
  twitter: { card: "summary", title, description },
};

const STATS = [
  ["3", "Currencies planned", "INR, AED and USD"],
  ["3", "Meeting options", "Meet, Zoom or your link"],
  ["3", "Reminders", "Before every call"],
  ["4", "Plan tiers", "Prices to be announced"],
] as const;

const FEATURES = [
  ["Availability", "Working hours, breaks, holidays, buffers and limits shape every slot.", "/features/availability-management", ["Hours", "Breaks", "Buffers"], "calendar"],
  ["Personal booking pages", "A public or unlisted page with your profile, services and policy.", "/features/personal-booking-pages", ["Public", "Unlisted"], "link"],
  ["Flexible pricing", "A separate price for each service, duration and currency.", "/features/individual-pricing-management", ["INR", "AED", "USD"], "tag"],
  ["Paid meetings", "Bookings confirm only after the payment is verified.", "/features/paid-meetings", ["Held", "Verified", "Confirmed"], "shield"],
  ["Meeting links", "Each consultant chooses how their calls happen.", "/features/automatic-meeting-generation", ["Google Meet", "Zoom", "Manual"], "video"],
  ["Reminders", "Automatic reminders help both sides arrive on time.", "/features/booking-reminders", ["24 h", "1 h", "15 min"], "bell"],
] as const;

const STEPS = [
  ["Set up", "Add your services, durations, prices and working hours.", "/marketing/how-bookacall-works", "Configure rules once"],
  ["Share", "Put your link in a social bio, your website or your email signature.", "/features/personalized-booking-links", "One personal URL"],
  ["Meet", "Visitors pick a time and pay. Meeting details go to both of you.", "/features/automatic-meeting-generation", "Verified & scheduled"],
] as const;

const AUDIENCES = [
  ["Founders", "/solutions/bookacall-for-founders", "Give “can I pick your brain?” messages a clear, paid route.", "Advisory"],
  ["Consultants", "/solutions/bookacall-for-consultants", "Sell scoped sessions with your own durations and prices.", "Scoped calls"],
  ["Coaches", "/solutions/bookacall-for-coaches", "Let clients book around your working hours and limits.", "1:1 coaching"],
  ["Mentors", "/solutions/bookacall-for-mentors", "Offer focused mentoring without arranging each call by hand.", "Office hours"],
  ["Agencies", "/solutions/bookacall-for-agencies", "Put several experts under one company with their own pages.", "Multi-expert"],
  ["Enterprises", "/solutions/bookacall-for-enterprises", "Keep roles, reporting and company data separate and organised.", "Multi-tenant"],
] as const;

const USE_CASES = [
  ["Strategy sessions", "/solutions/bookacall-for-strategy-sessions", "Executive & GTM direction"],
  ["Technical consultations", "/solutions/bookacall-for-technical-consultations", "Architecture & code audits"],
  ["Business mentorship", "/solutions/bookacall-for-business-mentorship", "Founder & operator guidance"],
  ["Online coaching", "/solutions/bookacall-for-online-coaching", "Recurring 1:1 client calls"],
] as const;

const BENEFITS = [
  ["No back-and-forth", "Visitors see open times instead of asking for them."],
  ["Paid before confirmed", "A booking is confirmed only after verification."],
  ["Right timezone", "Times are shown in the visitor's own timezone."],
  ["Fewer double bookings", "A slot is designed to be held while someone is checking out."],
  ["No customer account", "People book with contact details and payment."],
  ["Company ready", "Many companies, each with its own members and reports."],
] as const;

const MARQUEE_ITEMS = [
  "INR · AED · USD Currencies",
  "15-Min Checkout Slot Hold",
  "Google Meet & Zoom",
  "Automatic Timezone Detection",
  "Working Hours & Break Rules",
  "No Customer Account Needed",
  "Role-Based Company Isolation",
  "24h · 1h · 15m Call Reminders",
] as const;

const FAQS = [
  ["Can I sign up today?", "Not yet. BookACall is in development. You can try the slot selection demo and read how each part is designed to work."],
  ["Do my customers need an account?", "No. They book with their contact details and payment, then manage the booking through a secure link."],
  ["Which currencies are planned?", "INR, AED and USD to start, where the configured payment account is eligible to collect them."],
  ["Which meeting tools are planned?", "Google Meet, Zoom and manual meeting links, chosen by each consultant."],
  ["Can a whole company use it?", "Yes. The design supports many companies, each with its own members, roles, settings and reports."],
] as const;

const BOKEH = [
  ["8%", "56%", 190, 46, 0.2],
  ["16%", "30%", 30, 5, 0.4],
  ["42%", "26%", 34, 6, 0.5],
  ["55%", "78%", 170, 44, 0.14],
  ["70%", "14%", 46, 8, 0.3],
  ["86%", "58%", 210, 52, 0.18],
] as const;

function FeatureIcon({ kind }: { kind: (typeof FEATURES)[number][4] }) {
  const common = { viewBox: "0 0 24 24", className: "size-5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (kind) {
    case "calendar":
      return <svg aria-hidden {...common}><rect x="3" y="4" width="18" height="18" rx="3" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>;
    case "link":
      return <svg aria-hidden {...common}><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></svg>;
    case "tag":
      return <svg aria-hidden {...common}><circle cx="12" cy="12" r="9" /><path d="M12 7v10M15 9.5c0-1.1-1.3-2-3-2s-3 .9-3 2 1.3 2 3 2 3 .9 3 2-1.3 2-3 2-3-.9-3-2" /></svg>;
    case "shield":
      return <svg aria-hidden {...common}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>;
    case "video":
      return <svg aria-hidden {...common}><rect x="2" y="6" width="14" height="12" rx="2" /><path d="m22 8-6 4 6 4V8z" /></svg>;
    case "bell":
      return <svg aria-hidden {...common}><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></svg>;
  }
}

function Heading({ kicker, title, accent, sub }: { kicker: string; title: string; accent: string; sub?: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="pill">{toTitleCase(kicker)}</p>
      <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
        <BlurWords text={title} onScroll />{" "}
        <span className="sheen">
          <Typed text={accent} delay={0.18} onScroll />
        </span>
      </h2>
      {sub && <p className="mx-auto mt-5 max-w-2xl text-lg text-muted">{sub}</p>}
    </div>
  );
}

const More = ({ href, children }: { href: string; children: ReactNode }) => (
  <p className="mt-10 text-center">
    <Link href={href} className="btn-quiet">
      {children} <span aria-hidden className="btn-arrow">→</span>
    </Link>
  </p>
);

export default function Home() {
  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-line bg-linear-to-b from-soft to-bg">
        <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 opacity-75" />
        <div aria-hidden className="pointer-events-none absolute inset-0">
          {BOKEH.map(([left, top, size, blur, opacity]) => (
            <span key={left} className="bokeh" style={{ left, top, width: size, height: size, filter: `blur(${blur}px)`, opacity }} />
          ))}
        </div>

        <div className="wrap relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.02fr_1.08fr]">
          <div className="rise">
            <p className="pill">Paid Consultation Booking</p>
            <h1 className="mt-5 max-w-[12.5ch] text-[clamp(2.7rem,5.7vw,4.65rem)] font-extrabold leading-[1.03] tracking-[-0.035em]">
              <Typed text="Let People Book Your" delay={0.15} />{" "}
              <span className="grad-text">
                <Typed text="Time." delay={0.85} />
              </span>
            </h1>
            <p className="mt-6 max-w-[35rem] text-lg leading-relaxed text-muted">
              One personal link where people choose a consultation, pick a time, pay and receive the meeting details. Built for{" "}
              <WordRotator words={["founders", "consultants", "coaches", "mentors", "agencies"]} />.
            </p>

            <HeroLinkBar />

            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/marketing/interactive-product-demo" className="btn">
                Try The Booking Demo <span aria-hidden className="btn-arrow">→</span>
              </Link>
              <Link href="/marketing/features-overview" className="btn-quiet">
                See What&apos;s Inside
              </Link>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-sm font-semibold text-muted">
              {["No customer account", "Payment before confirmation", "Role-based access"].map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <span aria-hidden className="grid size-4 place-items-center rounded-full bg-tint text-[0.68rem] font-extrabold text-accent">✓</span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <figure className="rise min-w-0 [animation-delay:.2s]" aria-label="Example bookings arriving for a consultant. Sample data.">
            <div aria-hidden className="orbit">
              <div className="core">You</div>
              {[["a", "30 min"], ["b", "60 min"], ["c", "15 min"]].map(([ring, label]) => (
                <div key={ring} className={`ring ${ring}`}>
                  <i />
                  <span>{label}</span>
                </div>
              ))}
              <p className="stat-float one">
                <b>4</b>
                <small>upcoming calls</small>
              </p>
              <p className="stat-float two">
                <b>12</b>
                <small>completed this month</small>
              </p>
            </div>
            <Ticker />
            <figcaption className="mt-3 text-center text-xs text-muted">Illustration with sample data.</figcaption>
          </figure>
        </div>
      </section>

      {/* 2. CAPABILITIES MARQUEE */}
      <section aria-label="Platform capabilities" className="border-b border-line bg-surface/60 py-5 backdrop-blur-sm">
        <div className="marquee">
          {[0, 1].map((dup) => (
            <div key={dup} aria-hidden={dup === 1} className="marquee-track">
              {MARQUEE_ITEMS.map((item) => (
                <span key={item} className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-1.5 text-xs font-bold tracking-wide text-muted shadow-2xs">
                  <span className="size-1.5 rounded-full bg-accent" />
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* 3. LIVE INTERACTIVE DEMO */}
      <section className="wrap py-20 sm:py-24">
        <Heading kicker="Live demo" title="Pick A Time And" accent="See It Work" sub="Switch consultation length, sample currency, and meeting link type to test real availability logic." />
        <figure className="mx-auto mt-14 min-w-0 max-w-3xl">
          <div className="beam-border rounded-[1.35rem] border border-line bg-surface p-3 shadow-2xl shadow-black/15">
            <div className="flex items-center gap-3 px-3 py-3">
              <span aria-hidden className="icon">EC</span>
              <div className="mr-auto">
                <p className="font-bold">Example Consultant</p>
                <p className="text-sm text-muted">Business strategy consultation</p>
              </div>
              <span className="badge">Interactive Demo</span>
            </div>
            <SlotPicker />
          </div>
          <figcaption className="mt-3 text-center text-xs text-muted">A fictional profile with an example schedule. Nothing is booked or charged.</figcaption>
        </figure>
      </section>

      {/* 4. AT A GLANCE STATS */}
      <section aria-label="BookACall at a glance" className="stats-wash border-y border-line/60">
        <ul className="wrap grid grid-cols-2 gap-3 py-14 sm:gap-5 lg:grid-cols-4">
          {STATS.map(([n, t, d]) => (
            <li key={t} data-reveal className="card stat-cell text-center">
              <p className="grad-text inline-block font-display text-5xl font-extrabold">
                <Count to={Number(n)} />
              </p>
              <p className="mt-2 font-bold">{toTitleCase(t)}</p>
              <p className="mt-1 text-sm text-muted">{d}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 5. INSIDE BOOKACALL (INTERACTIVE TABS) */}
      <section className="wrap py-20 sm:py-24">
        <Heading kicker="Inside BookACall" title="See What The Platform" accent="Does For You" sub="Four parts of the product, in the order you meet them. Select one to look closer." />
        <Tabs />
      </section>

      {/* 6. FEATURES BENTO GRID */}
      <section className="wrap pb-24">
        <Heading kicker="Features" title="Everything You Need To" accent="Sell Your Time" sub="Scheduling, payment and meeting details handled in one flow." />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(([t, d, href, tags, icon]) => (
            <article key={t} data-reveal className="card flex flex-col">
              <span aria-hidden className="icon">
                <FeatureIcon kind={icon} />
              </span>
              <h3 className="mt-5 text-lg font-bold">{toTitleCase(t)}</h3>
              <p className="mt-2 flex-1 text-sm text-muted">{d}</p>
              <ul className="stage-sm">
                {tags.map((x, n) => (
                  <li key={x} className="mk-row" style={{ animationDelay: `${n * 0.12}s` }}>
                    <span>{x}</span>
                    <span aria-hidden className="text-accent">✓</span>
                  </li>
                ))}
              </ul>
              <Link href={href} className="more">
                {toTitleCase(`Learn more about ${t.toLowerCase()}`)} <span aria-hidden className="btn-arrow">→</span>
              </Link>
            </article>
          ))}
        </div>
        <More href="/marketing/features-overview">See All Features</More>
      </section>

      {/* 7. HOW IT WORKS (CONNECTED FLOW) */}
      <section className="border-y border-line bg-soft">
        <div className="wrap py-20 sm:py-24">
          <Heading kicker="How it works" title="From Link To Meeting In" accent="Three Steps" />
          <div className="relative mt-14">
            <div aria-hidden className="pointer-events-none absolute top-11 right-[16%] left-[16%] hidden h-px border-t-2 border-dashed border-accent/40 md:block" />
            <ol className="relative grid gap-5 md:grid-cols-3">
              {STEPS.map(([t, d, href, badge], i) => (
                <li key={t} data-reveal className="card flex flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <span aria-hidden className="grad-text font-display text-5xl font-extrabold">0{i + 1}</span>
                    <span className="badge">{badge}</span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold">{toTitleCase(t)}</h3>
                  <p className="my-3 flex-1 text-muted">{d}</p>
                  <Link href={href} className="more">
                    More On This Step <span aria-hidden className="btn-arrow">→</span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
          <More href="/marketing/how-bookacall-works">The Full Workflow</More>
        </div>
      </section>

      {/* 8. SOLUTIONS (AUDIENCES) */}
      <section className="wrap py-20 sm:py-24">
        <Heading kicker="Solutions" title="Built For People Whose" accent="Advice Is Asked For" />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {AUDIENCES.map(([name, href, text, tag]) => (
            <li key={name} data-reveal>
              <Link href={href} className="card group flex h-full flex-col">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold transition-colors group-hover:text-accent">{toTitleCase(name)}</h3>
                  <span className="badge">{tag}</span>
                </div>
                <p className="my-3 flex-1 text-sm text-muted">{text}</p>
                <span className="more">
                  Learn More <span aria-hidden className="btn-arrow">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 9. COMMON USE CASES */}
      <section className="wrap pb-24">
        <Heading kicker="Common use cases" title="Where People Start With" accent="BookACall" />
        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {USE_CASES.map(([name, href, sub], i) => (
            <li key={name} data-reveal>
              <Link href={href} className="card group flex h-full flex-col">
                <span className="font-display text-3xl font-extrabold text-gold transition-transform duration-300 group-hover:scale-105">0{i + 1}</span>
                <h3 className="mt-4 font-bold">{toTitleCase(name)}</h3>
                <p className="mt-1.5 mb-4 flex-1 text-xs text-muted">{sub}</p>
                <span className="more">
                  Read Scenario <span aria-hidden className="btn-arrow">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
        <More href="/marketing/use-cases">All Use Cases</More>
      </section>

      {/* 10. INTERACTIVE DASHBOARD PREVIEW */}
      <section className="border-y border-line bg-soft">
        <div className="wrap py-20 sm:py-24">
          <Heading kicker="Dashboard" title="Run Consultations From" accent="One Place" sub="A planned view of what is coming up and what needs attention. Filter or click any row to inspect." />
          <DashboardPreview />
        </div>
      </section>

      {/* 11. TEAM MANAGEMENT / INTERACTIVE ROLE LANES */}
      <section className="wrap py-20 sm:py-24">
        <Heading kicker="Team management" title="Everyone In The Right Lane," accent="Every Company Apart" sub="Platform, company and consultant permissions are separate. Select a role to inspect its lane." />
        <RoleExplorer />
        <More href="/business/role-based-access-control">Roles And Access</More>
      </section>

      {/* 12. BENEFITS */}
      <section className="wrap pb-24">
        <Heading kicker="Benefits" title="Why Choose" accent="BookACall" />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(([t, d]) => (
            <li key={t} data-reveal>
              <Link href="/marketing/benefits" className="card group block h-full">
                <div className="flex items-center gap-3">
                  <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-lg bg-tint text-xs font-extrabold text-accent transition-transform duration-300 group-hover:scale-110">✓</span>
                  <h3 className="font-bold">{toTitleCase(t)}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">{d}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 13. FAQ */}
      <section className="mx-auto max-w-3xl px-5 pb-24">
        <Heading kicker="FAQ" title="Questions," accent="Answered" />
        <Faq items={FAQS} />
        <More href="/trust-and-support/faqs">More Questions Answered</More>
      </section>

      {/* 14. FINAL CTA BANNER */}
      <section className="wrap">
        <div className="beam-border relative overflow-hidden rounded-3xl bg-linear-to-br from-[#178244] via-[#126b38] to-[#0a3f22] px-6 py-16 text-center text-white shadow-2xl shadow-black/20 sm:py-20">
          <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 opacity-20" />
          <div className="relative">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">Ready To Let People Book You?</h2>
            <p className="mx-auto mt-4 max-w-xl text-base opacity-90 sm:text-lg">
              Pick a time in the demo, then walk through the screens planned for consultants and companies.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/marketing/interactive-product-demo" className="btn bg-white! text-[#126a37]! shadow-xl!">
                Try The Demo <span aria-hidden className="btn-arrow">→</span>
              </Link>
              <Link href="/marketing/contact-us" className="btn-quiet border-white/50! bg-white/10! text-white! hover:bg-white/20!">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: "BookACall.gg", url: SITE_URL, description }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />
    </>
  );
}
