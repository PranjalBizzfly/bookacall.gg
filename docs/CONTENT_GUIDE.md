# Content guide

## Format
Each file in `apps/web/src/content/` default-exports `Record<path, PageContent>` (see `types.ts`, and `marketing.ts` for style).
Paths and titles come from `inventory.ts` (see `docs/ROUTES.md`). Check a file, from `apps/web`: `node check-content.ts <file-name-without-.ts>`.
Rules are enforced by `rules.ts`: at least 5 sections, 4 FAQs, 550 words, exactly 3 related inventory paths, title up to 60 characters, description 60 to 165, and no long sentence reused across pages. Aim for 600 to 750 words.

Added depth must be useful to that page's reader: worked scenarios (clearly hypothetical), step-by-step guidance, decision tables, checklists, edge cases. No filler, no restating the same point, and no new placeholders just to add length. Put sections in a sensible reading order and merge any one-line or bolted-on sections.

## Writing
- Source of truth: `Consultation Booking Platform.pdf` in the project root (`pdftotext -layout "Consultation Booking Platform.pdf" -`).
- Plain, specific English for visitors. Each page needs its own angle: what a reader of exactly this page wants to know. Concrete examples, decisions to make, edge cases, how it works.
- Vary section kinds (cards, steps, list, prose, table) and their order between pages. Do not fill a template by swapping names.
- Where two routes have near-identical titles (for example a feature page and an integration page), give them different angles.

## Truthfulness
- The product is in development. Say "is designed to", "will", or describe the design. Never claim something is operational, available to buy, or in use.
- No invented prices, commission rates, plan limits, statistics, testimonials, customers, case studies, certifications, compliance claims, contact details, release dates or version numbers.
- Missing facts go in a marked placeholder: "[Placeholder: ...]".
- SRS section 19 items (AI features, group, package, recurring, subscription consultations) and enterprise extras such as SSO and custom domains are roadmap: set `notice`.
- Microsoft Teams, and anything else not in the SRS, is not planned support: set `notice` saying so. PayPal, Razorpay and Stripe are potential providers, none confirmed. WhatsApp is optional, SMS optional.
- Don't state a third-party provider's fees, currency coverage, API limits or policies.
- Legal, financial or investment topics: no advice or promises of earnings; note the consultant is responsible for their own professional obligations.
- Example people, if needed, must be clearly hypothetical. No real company or person names.
