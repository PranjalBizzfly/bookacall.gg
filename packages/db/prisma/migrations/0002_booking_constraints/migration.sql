-- Database-level concurrency protection (PDF 7.3, business rule 2).
CREATE EXTENSION IF NOT EXISTS btree_gist;

-- No two live bookings of one consultant may overlap.
ALTER TABLE "Booking" ADD CONSTRAINT "Booking_no_overlap"
  EXCLUDE USING gist ("consultantId" WITH =, tstzrange("startsAt", "endsAt", '[)') WITH &&)
  WHERE ("status" IN ('CONFIRMED', 'RESCHEDULED'));

-- No two checkout holds may overlap. Delete expired holds in the same transaction before inserting.
-- Hold-versus-booking checks span two tables: take pg_advisory_xact_lock on the consultant first.
ALTER TABLE "SlotHold" ADD CONSTRAINT "SlotHold_no_overlap"
  EXCLUDE USING gist ("consultantId" WITH =, tstzrange("startsAt", "endsAt", '[)') WITH &&);

ALTER TABLE "Booking" ADD CONSTRAINT "Booking_time_order" CHECK ("endsAt" > "startsAt");
ALTER TABLE "Booking" ADD CONSTRAINT "Booking_amount" CHECK ("amountMinor" >= 0);
ALTER TABLE "ServicePrice" ADD CONSTRAINT "ServicePrice_amount" CHECK ("amountMinor" >= 0);
ALTER TABLE "PaymentRefund" ADD CONSTRAINT "PaymentRefund_amount" CHECK ("amountMinor" > 0);
ALTER TABLE "Review" ADD CONSTRAINT "Review_rating" CHECK ("rating" BETWEEN 1 AND 5);
