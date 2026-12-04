import { DateTime, IANAZone } from "luxon";

/** Wall-clock window in the consultant's timezone, "HH:mm". */
export interface Window { start: string; end: string }

export interface AvailabilityRules {
  timezone: string;
  /** ISO weekday (1 = Monday, 7 = Sunday) to working windows. */
  weekly: Partial<Record<number, Window[]>>;
  breaks?: Window[];
  /** Holidays and unavailable dates, "yyyy-MM-dd" in the consultant's timezone. */
  blockedDates?: string[];
  slotIntervalMin: number;
  bufferMin: number;
  minNoticeMin: number;
  maxAdvanceDays: number;
  maxPerDay?: number;
  maxPerWeek?: number;
}

/** A confirmed booking or an unexpired slot hold. */
export interface Booked { start: Date; end: Date }

export interface SlotQuery {
  rules: AvailabilityRules;
  /** First and last day to generate, "yyyy-MM-dd" in the consultant's timezone. */
  from: string;
  to: string;
  durationMin: number;
  now: Date;
  bookings?: Booked[];
  /** Busy blocks from connected calendars. They block time but do not count toward limits. */
  busy?: Booked[];
}

export interface Slot { start: Date; end: Date }

const MINUTE = 60_000;

/** Resolves a wall-clock time. Returns null if a DST change skips that time. */
function at(day: DateTime, hhmm: string): DateTime | null {
  const [hour, minute] = hhmm.split(":").map(Number) as [number, number];
  if (hour === 24 && minute === 0) return day.plus({ days: 1 }).startOf("day");
  const t = day.set({ hour, minute, second: 0, millisecond: 0 });
  return t.hour === hour && t.minute === minute ? t : null;
}

export function generateSlots(q: SlotQuery): Slot[] {
  const { rules, durationMin, now } = q;
  if (!IANAZone.isValidZone(rules.timezone)) throw new Error(`Invalid timezone: ${rules.timezone}`);
  if (!(durationMin > 0) || !(rules.slotIntervalMin > 0)) throw new Error("Duration and interval must be positive");

  const zone = { zone: rules.timezone };
  const bookings = q.bookings ?? [];
  const blocked = [...bookings, ...(q.busy ?? [])];
  const buffer = rules.bufferMin * MINUTE;
  const earliest = now.getTime() + rules.minNoticeMin * MINUTE;
  const latest = DateTime.fromJSDate(now, zone).plus({ days: rules.maxAdvanceDays }).endOf("day").toMillis();
  const dayKey = (d: Date) => DateTime.fromJSDate(d, zone).toISODate()!;
  const weekKey = (d: Date) => DateTime.fromJSDate(d, zone).toFormat("kkkk-WW");

  const slots: Slot[] = [];
  const last = DateTime.fromISO(q.to, zone);
  for (let day = DateTime.fromISO(q.from, zone); day <= last; day = day.plus({ days: 1 })) {
    const date = day.toISODate()!;
    if (rules.blockedDates?.includes(date)) continue;
    if (rules.maxPerDay !== undefined && bookings.filter((b) => dayKey(b.start) === date).length >= rules.maxPerDay) continue;
    const week = day.toFormat("kkkk-WW");
    if (rules.maxPerWeek !== undefined && bookings.filter((b) => weekKey(b.start) === week).length >= rules.maxPerWeek) continue;

    for (const window of rules.weekly[day.weekday] ?? []) {
      const open = at(day, window.start);
      const close = at(day, window.end);
      if (!open || !close) continue;
      for (let s = open.toMillis(); s + durationMin * MINUTE <= close.toMillis(); s += rules.slotIntervalMin * MINUTE) {
        const e = s + durationMin * MINUTE;
        if (s < earliest || s > latest) continue;
        const inBreak = (rules.breaks ?? []).some((br) => {
          const bs = at(day, br.start);
          const be = at(day, br.end);
          return bs && be && s < be.toMillis() && e > bs.toMillis();
        });
        if (inBreak) continue;
        if (blocked.some((b) => s < b.end.getTime() + buffer && e > b.start.getTime() - buffer)) continue;
        slots.push({ start: new Date(s), end: new Date(e) });
      }
    }
  }
  return slots;
}

/** Revalidation used before holding, confirming or rescheduling. */
export function isSlotAvailable(q: Omit<SlotQuery, "from" | "to">, start: Date): boolean {
  const date = DateTime.fromJSDate(start, { zone: q.rules.timezone }).toISODate()!;
  return generateSlots({ ...q, from: date, to: date }).some((s) => s.start.getTime() === start.getTime());
}
