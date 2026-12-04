import { createHmac, timingSafeEqual } from "node:crypto";
import { canTransition, type BookingStatus } from "./booking.ts";

export const SUPPORTED_CURRENCIES = ["INR", "AED", "USD"] as const;

/** Money is always integer minor units plus an explicit currency code. */
export interface Money { amountMinor: number; currency: string }

/** Constant-time HMAC-SHA256 check over the raw request body (hex signature). */
export function verifyHmacSignature(rawBody: string | Buffer, signatureHex: string, secret: string): boolean {
  if (!secret || !/^[0-9a-f]{64}$/i.test(signatureHex)) return false;
  const expected = createHmac("sha256", secret).update(rawBody).digest();
  return timingSafeEqual(expected, Buffer.from(signatureHex, "hex"));
}

export type CaptureDecision =
  | { action: "confirm" }
  | { action: "ignore"; reason: "duplicate_event" | "already_confirmed" }
  | { action: "refund"; reason: "slot_taken" | "booking_closed" }
  | { action: "review"; reason: "amount_mismatch" };

/**
 * Decides what a verified "payment captured" webhook does to a booking.
 * Callers must verify the signature first and run this inside the booking's database transaction.
 */
export function decideCapture(input: {
  eventAlreadyProcessed: boolean;
  status: BookingStatus;
  expected: Money;
  paid: Money;
  slotStillFree: boolean;
}): CaptureDecision {
  if (input.eventAlreadyProcessed) return { action: "ignore", reason: "duplicate_event" };
  if (input.status === "CONFIRMED" || input.status === "RESCHEDULED" || input.status === "COMPLETED")
    return { action: "ignore", reason: "already_confirmed" };
  if (input.paid.amountMinor !== input.expected.amountMinor || input.paid.currency !== input.expected.currency)
    return { action: "review", reason: "amount_mismatch" };
  if (!canTransition(input.status, "CONFIRMED")) return { action: "refund", reason: "booking_closed" };
  if (!input.slotStillFree) return { action: "refund", reason: "slot_taken" };
  return { action: "confirm" };
}
