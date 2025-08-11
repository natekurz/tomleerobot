# Tom Lee Robot — MVP

A Next.js 14 + Prisma (SQLite) app that shows market **probabilities**, **idea cards**, and basic **backtest** stats. Includes API routes and a mock cron to write daily prediction snapshots.

> **DISCLAIMER**: For demo purposes only. Not investment advice.

## Quick start

```bash
# 1) Install deps
npm i

# 2) Init the database and generate client
npm run db:push

# 3) Seed demo data
npm run db:seed

# 4) Launch the app
npm run dev
```

Open http://localhost:3000

## Scripts

- `npm run db:push` — create/update the local SQLite db
- `npm run db:seed` — seed mock predictions + ideas
- `npm run mock:cron` — simulate a daily job appending prediction snapshots
- `npm run dev` — run Next.js dev server

## Endpoints

- `GET /api/probabilities?horizon=1d|5d`
- `GET /api/ideas`
- `GET /api/ideas/:id/backtest`
- `POST /api/alerts` — body: `{ userId, triggerType: 'prob'|'vol'|'spread', threshold (0..1), scope: string[] }`

## Notes

- Database: Prisma + SQLite (`prisma/dev.db`)
- App Router with simple, clean UI
- This MVP uses mock data; swap the seed/cron for your real model outputs later.
