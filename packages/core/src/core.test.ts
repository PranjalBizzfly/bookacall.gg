import { createHmac } from "node:crypto";
import { describe, expect, it } from "vitest";
import { canTransition, decideCapture, generateSlots, isSlotAvailable, verifyHmacSignature, type AvailabilityRules } from "./index.ts";

const rules: AvailabilityRules = {
  timezone: "Asia/Kolkata",
  weekly: { 1: [{ start: "10:00", end: "12:00" }] },
  slotIntervalMin: 30, bufferMin: 0, minNoticeMin: 0, maxAdvanceDays: 60,
};
// 2026-12-07 is a Monday; 10:00 IST is 04:30 UTC.
const q = { rules, from: "2026-12-07", to: "2026-12-07", durationMin: 30, now: new Date("2026-12-01T00:00:00Z") };
const starts = (s: { start: Date }[]) => s.map((x) => x.start.toISOString().slice(11, 16));
const block = (a: string, b: string) => ({ start: new Date(`2026-12-07T${a}:00Z`), end: new Date(`2026-12-07T${b}:00Z`) });

describe("availability", () => {
  it("returns UTC slots for the consultant's local hours", () => {
    expect(starts(generateSlots(q))).toEqual(["04:30", "05:00", "05:30", "06:00"]);
  });
  it("removes breaks, blocked dates and busy time with buffer", () => {
    expect(starts(generateSlots({ ...q, rules: { ...rules, breaks: [{ start: "10:30", end: "11:00" }] } }))).toEqual(["04:30", "05:30", "06:00"]);
    expect(generateSlots({ ...q, rules: { ...rules, blockedDates: ["2026-12-07"] } })).toEqual([]);
    expect(starts(generateSlots({ ...q, rules: { ...rules, bufferMin: 15 }, busy: [block("05:00", "05:30")] }))).toEqual(["06:00"]);
  });
  it("applies notice, advance window and daily and weekly limits", () => {
    expect(starts(generateSlots({ ...q, now: new Date("2026-12-07T04:00:00Z"), rules: { ...rules, minNoticeMin: 60 } }))).toEqual(["05:00", "05:30", "06:00"]);
    expect(generateSlots({ ...q, rules: { ...rules, maxAdvanceDays: 3 } })).toEqual([]);
    expect(generateSlots({ ...q, rules: { ...rules, maxPerDay: 1 }, bookings: [block("04:30", "05:00")] })).toEqual([]);
    expect(generateSlots({ ...q, rules: { ...rules, maxPerWeek: 1 }, bookings: [block("04:30", "05:00")] })).toEqual([]);
  });
  it("follows daylight saving changes", () => {
    const ny = { ...rules, timezone: "America/New_York" };
    const first = (date: string) => generateSlots({ ...q, rules: ny, from: date, to: date, now: new Date("2027-02-01T00:00:00Z") })[0]!.start.toISOString();
    expect(first("2027-03-08")).toBe("2027-03-08T15:00:00.000Z"); // EST
    expect(first("2027-03-15")).toBe("2027-03-15T14:00:00.000Z"); // EDT
  });
  it("revalidates a chosen slot", () => {
    const base = { rules, durationMin: 30, now: q.now };
    const start = new Date("2026-12-07T04:30:00Z");
    expect(isSlotAvailable(base, start)).toBe(true);
    expect(isSlotAvailable({ ...base, bookings: [block("04:30", "05:00")] }, start)).toBe(false);
  });
});

describe("payments", () => {
  const money = { amountMinor: 500000, currency: "INR" };
  const base = { eventAlreadyProcessed: false, status: "PAYMENT_PENDING" as const, expected: money, paid: money, slotStillFree: true };
  it("confirms only a matching, first-time capture", () => {
    expect(decideCapture(base).action).toBe("confirm");
    expect(decideCapture({ ...base, eventAlreadyProcessed: true }).action).toBe("ignore");
    expect(decideCapture({ ...base, status: "CONFIRMED" }).action).toBe("ignore");
    expect(decideCapture({ ...base, paid: { ...money, currency: "USD" } }).action).toBe("review");
  });
  it("handles a delayed webhook after expiry", () => {
    expect(decideCapture({ ...base, status: "EXPIRED" }).action).toBe("confirm");
    expect(decideCapture({ ...base, status: "EXPIRED", slotStillFree: false }).action).toBe("refund");
    expect(decideCapture({ ...base, status: "CANCELLED" }).action).toBe("refund");
  });
  it("verifies webhook signatures", () => {
    const sig = createHmac("sha256", "s").update("{}").digest("hex");
    expect(verifyHmacSignature("{}", sig, "s")).toBe(true);
    expect(verifyHmacSignature("{ }", sig, "s")).toBe(false);
    expect(verifyHmacSignature("{}", "nope", "s")).toBe(false);
  });
  it("does not let a refunded booking return to confirmed", () => {
    expect(canTransition("REFUNDED", "CONFIRMED")).toBe(false);
  });
});
