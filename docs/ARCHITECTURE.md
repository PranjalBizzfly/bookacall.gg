# Architecture

Sources: "Consultation Booking Platform" SRS v1.0 and the project brief.

## Shape
Next.js web → NestJS REST API (not yet written) → PostgreSQL, Redis/BullMQ, S3-compatible storage → Google, Zoom, payment and email providers.

## Decisions
1. **Booking rules are framework-free** (`packages/core`). The API and any merged calendar product can reuse them.
2. **Time:** stored as UTC `timestamptz` with IANA zone names. Availability is defined in the consultant's zone.
3. **Money:** integer minor units plus ISO currency code. No automatic conversion.
4. **Double booking:** PostgreSQL exclusion constraints on bookings and holds, plus a per-consultant advisory lock for the hold-versus-booking check.
5. **Payment truth:** only a signature-verified webhook confirms. `PaymentEvent(provider, eventId)` is unique for idempotency.
6. **Late payment:** an expired booking is confirmed if the slot is still free, otherwise refunded.
7. **Price history:** each booking stores a snapshot of service, price and policy.
8. **Tenancy:** every company-scoped query must filter by `companyId` on the server. Enforcement lands with the API.
9. **Public URLs:** consultant pages live at `/{slug}`, so `RESERVED_SLUGS` blocks collisions with site routes.
10. **Versions:** Prisma 6 and TypeScript 5.9 are pinned; Prisma's newest tag was a release candidate.

## API module plan (SRS 15.3)
Auth, User, Company, Membership, RolePermission, Consultant, Profile, Service, Pricing, Availability, Calendar, Booking, Payment, Invoice, Refund, Meeting, Notification, Customer, Review, Analytics, Integration, Webhook, Subscription, AuditLog, Admin.

## Design system
Tokens in `apps/web/src/app/globals.css` (light and dark). One accent colour, system fonts, no gradients or 3D yet.
