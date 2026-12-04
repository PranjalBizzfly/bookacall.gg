"use client";

import Link from "next/link";
import { useState } from "react";

export function HeroLinkBar() {
  const [handle, setHandle] = useState("alex");
  const clean = handle.toLowerCase().replace(/[^a-z0-9-]/g, "") || "you";

  return (
    <div className="mt-7 max-w-md rounded-2xl border border-line bg-surface/85 p-1.5 shadow-lg shadow-black/5 backdrop-blur-md transition focus-within:border-accent">
      <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
        <label htmlFor="hero-handle" className="sr-only">Preview your personal booking handle</label>
        <div className="flex min-w-0 flex-1 items-center pl-3 text-sm">
          <span className="shrink-0 font-semibold text-muted">bookacall.gg/</span>
          <input
            id="hero-handle"
            type="text"
            value={handle}
            maxLength={24}
            onChange={(e) => setHandle(e.target.value)}
            aria-label="Preview booking handle"
            className="min-w-0 flex-1 bg-transparent font-bold text-ink outline-none placeholder:text-muted"
            placeholder="your-name"
          />
        </div>
        <Link href="/marketing/interactive-product-demo" className="btn py-2! px-4! text-xs! shrink-0">
          Preview /{clean} <span aria-hidden className="btn-arrow">→</span>
        </Link>
      </div>
    </div>
  );
}

type BookingItem = {
  id: string;
  title: string;
  guest: string;
  duration: string;
  amount: string;
  status: "Confirmed" | "Payment pending" | "Completed";
  when: string;
  channel: string;
};

const SAMPLE_BOOKINGS: readonly BookingItem[] = [
  { id: "1", title: "Strategy consultation", guest: "Aarav M.", duration: "60 min", amount: "$160", status: "Confirmed", when: "Tomorrow · 11:00 AM", channel: "Google Meet" },
  { id: "2", title: "Technical review", guest: "Maya K.", duration: "30 min", amount: "₹5,000", status: "Confirmed", when: "Thu · 4:30 PM", channel: "Zoom" },
  { id: "3", title: "Mentorship call", guest: "Zaid R.", duration: "30 min", amount: "AED 330", status: "Payment pending", when: "Fri · 2:00 PM", channel: "Google Meet" },
  { id: "4", title: "Architecture advisory", guest: "Elena V.", duration: "60 min", amount: "$160", status: "Completed", when: "Mon · 10:00 AM", channel: "Manual link" },
];

const FILTERS = ["All", "Confirmed", "Payment pending", "Completed"] as const;
const SPARK_BARS = [38, 52, 46, 68, 62, 84, 96];

export function DashboardPreview() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [selectedId, setSelectedId] = useState<string>("1");

  const visible = filter === "All" ? SAMPLE_BOOKINGS : SAMPLE_BOOKINGS.filter((b) => b.status === filter);
  const selected = visible.find((b) => b.id === selectedId) ?? visible[0] ?? SAMPLE_BOOKINGS[0]!;

  return (
    <figure data-reveal className="card beam-border mx-auto mt-14 max-w-4xl shadow-2xl shadow-black/15">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <div className="flex items-center gap-2">
          <span aria-hidden className="size-2.5 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]" />
          <span className="font-display text-sm font-extrabold">Consultant Workspace (Sample Preview)</span>
        </div>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter sample bookings">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`rounded-full px-3 py-1 text-xs font-bold transition ${filter === f ? "bg-accent text-accent-ink shadow-xs" : "bg-soft text-muted hover:text-ink"}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <dl className="mt-5 grid gap-4 sm:grid-cols-3">
        {[
          ["Upcoming", "4", "Across 3 currencies"],
          ["Completed this month", "12", "+20% vs prior sample"],
          ["Awaiting payment", "1", "15-min slot hold active"],
        ].map(([k, v, sub]) => (
          <div key={k} className="rounded-2xl border border-line bg-soft p-4 transition hover:border-accent/50">
            <dt className="text-xs font-semibold uppercase tracking-wider text-muted">{k}</dt>
            <dd className="mt-1 font-display text-3xl font-extrabold">{v}</dd>
            <p className="mt-1 text-xs text-muted">{sub}</p>
          </div>
        ))}
      </dl>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1.35fr_0.95fr]">
        <ul className="divide-y divide-line rounded-2xl border border-line bg-bg/50 px-3 text-sm">
          {visible.map((b) => {
            const active = selected.id === b.id;
            return (
              <li key={b.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(b.id)}
                  className={`flex w-full flex-wrap items-center justify-between gap-2 rounded-xl px-2 py-3 text-left transition ${active ? "bg-tint/70" : "hover:bg-soft/80"}`}
                >
                  <span>
                    <strong className="block text-ink">{b.title} · {b.duration}</strong>
                    <small className="text-xs text-muted">{b.guest} · {b.when}</small>
                  </span>
                  <span className={`badge ${b.status === "Payment pending" ? "bg-gold/15! text-gold!" : ""}`}>{b.status}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex flex-col justify-between rounded-2xl border border-line bg-soft p-4 text-sm">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-accent">Selected Call</span>
              <span className="text-xs font-bold text-muted">{selected.channel}</span>
            </div>
            <p className="mt-2 font-display text-lg font-extrabold">{selected.title}</p>
            <p className="mt-1 text-xs text-muted">Client: {selected.guest} · {selected.when}</p>
            <div className="mt-3 flex items-center justify-between rounded-xl border border-line bg-surface px-3 py-2 text-xs">
              <span className="text-muted">Session Fee</span>
              <strong className="text-ink">{selected.amount}</strong>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-line">
            <div className="flex items-center justify-between text-xs text-muted">
              <span>Sample weekly cadence</span>
              <span className="font-bold text-accent">7-day view</span>
            </div>
            <div aria-hidden className="mt-2 flex h-12 items-end gap-1.5">
              {SPARK_BARS.map((h, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-t-md bg-accent/35 transition-all duration-300 hover:bg-accent"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <figcaption className="mt-4 text-center text-xs text-muted">
        Interactive illustration with made-up sample data. The dashboard is not built yet.
      </figcaption>
    </figure>
  );
}

const ROLES = [
  {
    name: "Platform admin",
    scope: "Global governance",
    summary: "Oversees platform-wide policies, tenant onboarding, currencies and compliance boundaries.",
    permissions: ["Approve company workspaces", "Monitor gateway & currency rules", "Audit platform health"],
  },
  {
    name: "Company admin",
    scope: "Organization workspace",
    summary: "Manages team consultants, company-wide payouts, shared policies and organization reports.",
    permissions: ["Invite & configure consultants", "View company revenue & booking reports", "Set brand & cancellation policy"],
  },
  {
    name: "Consultant",
    scope: "Personal schedule & pricing",
    summary: "Owns working hours, breaks, service durations, prices and meeting link preferences.",
    permissions: ["Publish personal booking link", "Manage calendar buffers & holidays", "Receive automated call reminders"],
  },
  {
    name: "Customer",
    scope: "Self-service booking link",
    summary: "Books in minutes with contact details and payment—no customer account required.",
    permissions: ["View real-time open slots in local timezone", "Complete verified checkout hold", "Manage booking via secure link"],
  },
] as const;

export function RoleExplorer() {
  const [active, setActive] = useState(0);
  const role = ROLES[active]!;

  return (
    <div className="mx-auto mt-10 max-w-4xl">
      <div className="flex flex-wrap justify-center gap-3" role="tablist" aria-label="Platform roles">
        {ROLES.map((r, i) => (
          <button
            key={r.name}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`card cursor-pointer px-6 py-3.5 font-bold transition ${i === active ? "border-accent! bg-tint/50! text-accent shadow-md" : ""}`}
          >
            {r.name}
          </button>
        ))}
      </div>

      <div key={role.name} role="tabpanel" className="card rise mt-6 grid gap-6 md:grid-cols-[1.15fr_1fr] md:items-center">
        <div>
          <span className="badge">{role.scope}</span>
          <h3 className="mt-3 font-display text-2xl font-extrabold">{role.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{role.summary}</p>
        </div>
        <ul className="space-y-2 rounded-2xl border border-line bg-soft p-4 text-sm">
          {role.permissions.map((p) => (
            <li key={p} className="flex items-center gap-2.5">
              <span aria-hidden className="grid size-5 shrink-0 place-items-center rounded-full bg-tint text-xs font-bold text-accent">✓</span>
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
