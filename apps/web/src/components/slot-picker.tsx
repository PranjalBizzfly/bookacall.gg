"use client";

import { useEffect, useMemo, useState } from "react";
import { generateSlots, type AvailabilityRules, type Window } from "@bookacall/core/availability";

const day: Window[] = [{ start: "10:00", end: "18:00" }];
const EXAMPLE: AvailabilityRules = {
  timezone: "Asia/Kolkata",
  weekly: { 1: day, 2: day, 3: day, 4: day, 5: day, 6: [{ start: "10:00", end: "14:00" }] },
  breaks: [{ start: "13:00", end: "14:00" }],
  slotIntervalMin: 30, bufferMin: 0, minNoticeMin: 120, maxAdvanceDays: 21,
};

const SERVICES = [
  { duration: 15, name: "Quick Clarity", prices: { USD: "$45", INR: "₹2,500", AED: "AED 165" } },
  { duration: 30, name: "Business Strategy", prices: { USD: "$90", INR: "₹5,000", AED: "AED 330" } },
  { duration: 60, name: "Architecture Deep-Dive", prices: { USD: "$160", INR: "₹9,500", AED: "AED 590" } },
] as const;

type Currency = "USD" | "INR" | "AED";
const CURRENCIES: readonly Currency[] = ["USD", "INR", "AED"];
const PROVIDERS = ["Google Meet", "Zoom", "Custom Link"] as const;

export function SlotPicker() {
  // Set after mount: the visitor's clock and timezone are unknown during server rendering.
  const [env, setEnv] = useState<{ now: Date; zone: string }>();
  const [duration, setDuration] = useState<15 | 30 | 60>(30);
  const [currency, setCurrency] = useState<Currency>("USD");
  const [provider, setProvider] = useState<(typeof PROVIDERS)[number]>("Google Meet");
  const [date, setDate] = useState<string>();
  const [slot, setSlot] = useState<number>();
  const [phase, setPhase] = useState<"pick" | "held" | "confirmed">("pick");

  useEffect(() => setEnv({ now: new Date(), zone: Intl.DateTimeFormat().resolvedOptions().timeZone }), []);

  const days = useMemo(() => {
    if (!env) return [];
    const iso = (d: Date) => new Intl.DateTimeFormat("en-CA", { timeZone: EXAMPLE.timezone }).format(d);
    const slots = generateSlots({ rules: EXAMPLE, from: iso(env.now), to: iso(new Date(env.now.getTime() + 21 * 86_400_000)), durationMin: duration, now: env.now });
    // Group by the visitor's local date, which can differ from the consultant's.
    const key = new Intl.DateTimeFormat("en-CA", { timeZone: env.zone });
    const grouped = new Map<string, Date[]>();
    for (const s of slots) grouped.set(key.format(s.start), [...(grouped.get(key.format(s.start)) ?? []), s.start]);
    return [...grouped].slice(0, 10);
  }, [env, duration]);

  if (!env) return <div className="card" role="status">Loading available times…</div>;
  const times = days.find(([d]) => d === date)?.[1] ?? days[0]?.[1] ?? [];
  const activeDate = days.some(([d]) => d === date) ? date : days[0]?.[0];
  const fmt = (d: Date, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(undefined, { timeZone: env.zone, ...o }).format(d);
  const activeService = SERVICES.find((s) => s.duration === duration) ?? SERVICES[1];

  return (
    <div className="card space-y-5">
      {/* Step 1: Service & Currency */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Consultation service and duration">
          {SERVICES.map((s) => (
            <button
              key={s.duration}
              type="button"
              className="chip flex items-center gap-2"
              aria-pressed={duration === s.duration}
              onClick={() => { setDuration(s.duration); setSlot(undefined); setPhase("pick"); }}
            >
              <span>{s.duration} min</span>
              <span className="text-xs opacity-80">{s.prices[currency]}</span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1 rounded-xl border border-line bg-soft p-1" role="group" aria-label="Sample currency">
          {CURRENCIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCurrency(c)}
              aria-pressed={currency === c}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${currency === c ? "bg-surface text-accent shadow-xs" : "text-muted hover:text-ink"}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Provider & Timezone */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Meeting link preference">
          <span className="font-semibold text-ink">Link:</span>
          {PROVIDERS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setProvider(p)}
              aria-pressed={provider === p}
              className={`rounded-full border px-2.5 py-0.5 font-semibold transition ${provider === p ? "border-accent bg-tint text-accent" : "border-line hover:border-accent/50"}`}
            >
              {p}
            </button>
          ))}
        </div>
        <span>Times in <strong className="text-ink">{env.zone}</strong></span>
      </div>

      {/* Step 2: Date */}
      <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Date">
        {days.map(([d, list]) => (
          <button
            key={d}
            type="button"
            className="chip shrink-0 text-left"
            aria-pressed={d === activeDate}
            onClick={() => { setDate(d); setSlot(undefined); setPhase("pick"); }}
          >
            <span className="block">{fmt(list[0]!, { weekday: "short", day: "numeric", month: "short" })}</span>
            <span className="block text-[0.68rem] opacity-75">{list.length} open</span>
          </button>
        ))}
      </div>

      {/* Step 3: Time Slots */}
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5" role="group" aria-label="Time">
        {times.map((t) => (
          <button
            key={t.getTime()}
            type="button"
            className="chip"
            aria-pressed={slot === t.getTime()}
            onClick={() => { setSlot(t.getTime()); setPhase("pick"); }}
          >
            {fmt(t, { hour: "numeric", minute: "2-digit" })}
          </button>
        ))}
      </div>

      {/* Interactive Summary & Demo Hold */}
      <div aria-live="polite" className={`rounded-2xl border p-4 transition-all ${slot ? "border-accent/50 bg-tint/60" : "border-line bg-soft"}`}>
        {slot ? (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-0.5 text-sm">
              <p className="font-bold text-ink">
                {activeService.name} ({duration} min) · {activeService.prices[currency]}
              </p>
              <p className="text-muted">
                {fmt(new Date(slot), { dateStyle: "full", timeStyle: "short" })} · {provider}
              </p>
              {phase === "held" && (
                <p className="text-xs font-bold text-accent">Demo state: Slot held for 15:00 while checkout is verified.</p>
              )}
              {phase === "confirmed" && (
                <p className="text-xs font-bold text-accent">Demo state: Confirmed! Meeting details &amp; reminders previewed (no real booking).</p>
              )}
            </div>
            <div className="flex shrink-0 gap-2">
              {phase === "pick" && (
                <button type="button" className="btn py-2! px-4! text-xs!" onClick={() => setPhase("held")}>
                  Preview Hold <span aria-hidden className="btn-arrow">→</span>
                </button>
              )}
              {phase === "held" && (
                <button type="button" className="btn py-2! px-4! text-xs!" onClick={() => setPhase("confirmed")}>
                  Simulate Verify <span aria-hidden className="btn-arrow">✓</span>
                </button>
              )}
              {phase === "confirmed" && (
                <button type="button" className="btn-quiet py-2! px-4! text-xs!" onClick={() => setPhase("pick")}>
                  Reset Demo
                </button>
              )}
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted">Choose a time slot above to preview the booking hold and confirmation flow. This is a sample demo — nothing is booked or charged.</p>
        )}
      </div>
    </div>
  );
}
