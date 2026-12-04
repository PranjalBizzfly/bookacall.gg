# BookACall.gg

Multi-company paid consultation booking SaaS. **In development**: see [docs/PROGRESS.md](docs/PROGRESS.md).

## Layout
| Path | Contents |
|---|---|
| `apps/web` | Next.js website |
| `packages/core` | Booking rules: slots, status transitions, payment decisions |
| `packages/db` | Prisma schema and SQL migrations |
| `docs` | Architecture, progress, route inventory |

## Commands
```
pnpm install
pnpm dev          # website at http://localhost:3000
pnpm test
pnpm typecheck
pnpm build
```
Smoke test (after a build): `pnpm --filter @bookacall/web exec next start -p 3217`, then `node smoke.mjs` from `apps/web`.
Content rules: see [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md).

## Environment variables
| Name | Used by | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | web | Canonical, sitemap and Open Graph base URL. Set before any deploy. |
| `DATABASE_URL` | db | PostgreSQL connection string. |

Never commit `.env` files or credentials.
