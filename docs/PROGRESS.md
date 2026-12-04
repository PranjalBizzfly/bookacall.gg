# Progress

## Verified
| Item | Check |
|---|---|
| Slot generation, status transitions, capture decision, HMAC check | 9 unit tests, type check |
| All 300 website routes | Production build; HTTP test of every route (status, one h1, canonical, description, unique title, internal links) |
| Content rules on 299 content pages (home is a component) | Tests: 550+ words, 5+ sections, 4+ FAQs, unique headings and long sentences, valid related links |
| Prisma schema | `prisma validate` |

## Content state
About 172,000 words; 550 to 681 per page (median 571), most below the 600 to 750 aim. **Not editorially reviewed by a person.**
There are 515 `[Placeholder: ...]` markers on 203 pages. They are visible to visitors and must be resolved before launch.
Content rules are now 550+ words, 5+ sections and 4+ FAQs. New sections were mostly appended, so reading order and overlap need an editorial pass.
Resource pages state publishing promises (dated corrections, approval steps for customer stories) that need agreement.

## Written but not verified
- SQL migrations (never run: no database on this machine).
- Visual layout, responsiveness, dark theme, menu and demo clicks (no browser testing).
- Accessibility and Core Web Vitals (not audited).

## Not started
- NestJS API, authentication, RBAC, tenant isolation, protected routes.
- Working sign-up, login, onboarding and dashboard (those routes only explain the step and are not indexed).
- Profiles, services, availability screens, booking and checkout.
- Gateways, Google/Outlook Calendar, Meet, Zoom, email, jobs.
- Dashboards, reports, public API, outbound webhooks, widgets.
- CI/CD, monitoring, backups, deployment and API documentation.
- Open Graph images, SoftwareApplication schema.

## Open questions
1. SRS closing note: merge with an existing "calendar project" (ask Umesh or Rahul Jadhav).
2. https://bookacall.gg/ returned 404 on 2026-12-03. Is there another reference?
3. Merchant country and first payment gateway?
4. Contact details, legal entity, privacy and terms text, plan prices.
5. Confirm BookACall.gg as the final domain (SRS says `[ProductName].gg`).

## Review before publishing
- Statements inferred beyond the SRS, for example password reset, reminder behaviour after rescheduling, and weeks running Monday to Sunday.
- Cautionary wording on financial advice, investment discussions, HR and professional services.
- Prices on route 29 label the SRS's unmarked example amounts as INR.
- Pages with near-identical topics (feature, integration, payment and security twins) for search duplication.
