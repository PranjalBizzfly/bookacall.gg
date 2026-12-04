"use client";

import Link from "next/link";
import { useState } from "react";
import { toTitleCase } from "@/lib/title-case";

const TABS = [
  {
    title: "Set your availability",
    text: "Working hours, breaks, holidays, buffers and limits shape every slot you offer.",
    card: "Weekly hours & rules",
    badge: "Live rules",
    href: "/features/availability-management",
    link: "Explore Availability",
  },
  {
    title: "Share one link",
    text: "Visitors choose a service, a duration and an open time in their own timezone.",
    card: "bookacall.gg/you",
    badge: "Public page",
    href: "/features/personal-booking-pages",
    link: "Explore Booking Pages",
  },
  {
    title: "Get paid first",
    text: "The slot is held during checkout and confirmed only after the payment is verified.",
    card: "Checkout pipeline",
    badge: "Verified",
    href: "/features/paid-meetings",
    link: "Explore Paid Meetings",
  },
  {
    title: "Meet on time",
    text: "Meeting details go to both of you, with reminders before the call.",
    card: "Call & reminders",
    badge: "Automated",
    href: "/features/booking-reminders",
    link: "Explore Reminders",
  },
] as const;

export function Tabs() {
  const [active, setActive] = useState(0);
  const [lunchBreak, setLunchBreak] = useState(true);
  const [bufferRule, setBufferRule] = useState(true);
  const [copied, setCopied] = useState(false);
  const t = TABS[active]!;

  function copySample() {
    navigator.clipboard?.writeText("https://bookacall.gg/you").catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    // The progress bar drives the auto-advance, so pausing on hover or focus pauses both.
    <div className="in-tabs mt-14 grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
      <div className="grid min-w-0 gap-2.5" role="group" aria-label="Parts of BookACall">
        {TABS.map((tab, i) => (
          <button key={tab.title} type="button" aria-pressed={i === active} onClick={() => setActive(i)} className="in-tab">
            <span aria-hidden className="icon">{i + 1}</span>
            <span className="min-w-0 flex-1">
              <span className="block font-bold">{toTitleCase(tab.title)}</span>
              <span className="in-tab-text">{tab.text}</span>
            </span>
            {i === active && (
              <span aria-hidden className="in-tab-progress">
                <i onAnimationEnd={() => setActive((i + 1) % TABS.length)} />
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="min-w-0">
        <div className="stage beam-border">
          <span aria-hidden className="orb" />
          <span aria-hidden className="orb b" />
          <div key={active} className="card relative w-full max-w-md shadow-2xl shadow-black/15">
            <div className="flex items-center justify-between gap-3 border-b border-line pb-3">
              <p className="font-display font-extrabold">{toTitleCase(t.card)}</p>
              <span className="badge">{t.badge}</span>
            </div>

            {active === 0 && (
              <div className="mt-4 space-y-2.5">
                <div className="mk-row">
                  <span>Monday – Friday</span>
                  <span className="font-bold text-accent">10:00 – 18:00</span>
                </div>
                <button
                  type="button"
                  onClick={() => setLunchBreak((v) => !v)}
                  className="mk-row w-full cursor-pointer text-left"
                  style={{ animationDelay: "0.08s" }}
                >
                  <span>Daily lunch break (13:00 – 14:00)</span>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${lunchBreak ? "bg-tint text-accent" : "bg-soft text-muted"}`}>
                    {lunchBreak ? "Active" : "Off"}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setBufferRule((v) => !v)}
                  className="mk-row w-full cursor-pointer text-left"
                  style={{ animationDelay: "0.16s" }}
                >
                  <span>15 min buffer between calls</span>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${bufferRule ? "bg-tint text-accent" : "bg-soft text-muted"}`}>
                    {bufferRule ? "Active" : "Off"}
                  </span>
                </button>
              </div>
            )}

            {active === 1 && (
              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-line bg-soft px-3 py-2 text-xs">
                  <span className="truncate font-mono font-semibold text-ink">https://bookacall.gg/you</span>
                  <button type="button" onClick={copySample} className="rounded-lg bg-surface px-2.5 py-1 font-bold text-accent shadow-xs transition hover:bg-tint">
                    {copied ? "Copied ✓" : "Copy"}
                  </button>
                </div>
                <ul className="space-y-2">
                  {[["15 min intro", "USD / INR / AED"], ["30 min strategy", "Most booked"], ["60 min deep-dive", "Full review"]].map(([label, meta], i) => (
                    <li key={label} className="mk-row" style={{ animationDelay: `${i * 0.1}s` }}>
                      <span className="font-semibold">{label}</span>
                      <span className="text-xs font-bold text-accent">{meta}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {active === 2 && (
              <ul className="mt-4 space-y-2.5">
                {[
                  ["1. Slot held", "Locked 15 min during checkout", "bg-gold"],
                  ["2. Payment verified", "Gateway confirmation checked", "bg-accent"],
                  ["3. Booking confirmed", "Calendar & details unlocked", "bg-accent"],
                ].map(([step, sub, dot], i) => (
                  <li key={step} className="mk-row" style={{ animationDelay: `${i * 0.12}s` }}>
                    <span className="flex items-center gap-2.5">
                      <span aria-hidden className={`size-2.5 rounded-full ${dot}`} />
                      <span><strong className="block text-sm">{step}</strong><small className="text-xs text-muted">{sub}</small></span>
                    </span>
                    <span aria-hidden className="font-bold text-accent">✓</span>
                  </li>
                ))}
              </ul>
            )}

            {active === 3 && (
              <ul className="mt-4 space-y-2.5">
                {[
                  ["24 hours before", "Calendar summary sent"],
                  ["1 hour before", "Preparation reminder"],
                  ["15 minutes before", "Direct Meet / Zoom link"],
                ].map(([time, note], i) => (
                  <li key={time} className="mk-row" style={{ animationDelay: `${i * 0.12}s` }}>
                    <span><strong className="block text-sm">{time}</strong><small className="text-xs text-muted">{note}</small></span>
                    <span className="badge">Sent</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <p className="mt-5">
          <Link href={t.href} className="more">
            {toTitleCase(t.link)} <span aria-hidden className="btn-arrow">→</span>
          </Link>
        </p>
      </div>
    </div>
  );
}
