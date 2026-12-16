# Amethyst Care website

Next.js 16 (App Router) + React 19 + Tailwind CSS v4 + Payload CMS 4 (beta), self-hosted on EC2.
See `DEPLOYMENT.md` for how it runs in production.

## Layout
- `src/app/(frontend)/` — public pages. Most are static; `/press` reads press coverage from Payload.
- `src/app/(payload)/` — Payload admin (`/admin`) and REST API (`/api/...`). Generated; don't edit by hand.
- `src/collections/` — Payload collections: `admins` (with `role`: admin | press-bot), `media`, `press-coverage`.
- `src/payload.config.ts` — Payload config: SQLite via `DATABASE_URL`, secret via `PAYLOAD_SECRET`.
- `src/migrations/` — database migrations. After changing a collection, run `pnpm migrate:create <name>` and commit the result.
- `src/app/(frontend)/legal-content/` — legal page text, converted from the source Word documents. Don't change the wording.
- `src/config/site-settings.json` — analytics, custom scripts and SEO settings.
- `deploy/` — systemd service, nginx config, backup and update scripts.

## Rules
- Keep secrets out of the code and out of `NEXT_PUBLIC_*` variables; they live in the server's `.env`.
- Access control: `isFullAdmin` for anything that changes data. The press bot may only create draft `press-coverage` items.
- Local API calls from user-facing code must pass `overrideAccess: false` (Payload 4's default) and the request's `user`.
- Images in `public/` are stored with Git LFS.
- Site copy: plain, American-leaning wording; keep "value-based care" and "self-reported"; don't overstate clinical or financial claims; call the product "the Amethyst Care Companion".

## Commands
- `pnpm dev` — local development (creates `./data/payload.db`)
- `pnpm build` / `pnpm start` — production build and server
- `pnpm generate:types` / `pnpm generate:importmap` — after changing collections
- `npx tsc --noEmit` — type-check
