# CLAUDE.md

## Project Overview

BunStore — a full-stack e-commerce application built with Next.js 16 (App Router), React 19, TypeScript, and the Bun runtime.

## Tech Stack

- **Runtime:** Bun
- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript (strict mode)
- **Database:** SQLite (dev, via `bun:sqlite`) / PostgreSQL (prod, via `@neondatabase/serverless`)
- **ORM:** Drizzle ORM
- **State Management:** Zustand (cart state persisted to localStorage)
- **Styling:** Tailwind CSS v4
- **UI Components:** Shadcn/ui-style components in `components/ui/`
- **Icons:** Lucide React

## Commands

```bash
bun install           # Install dependencies
bun run dev           # Start dev server (uses Bun runtime)
bun run build         # Production build (next build)
bun run start         # Start production server
bun run lint          # Run ESLint
```

## Project Structure

```
app/                  # Next.js App Router pages
  (shop)/             # Route group for shop pages (home, about, products)
  cart/               # Shopping cart page
  checkout/           # Checkout page
components/           # React components
  ui/                 # Reusable UI primitives (Button, Card, Input, Badge)
hooks/                # Custom React hooks (use-cart.ts)
lib/                  # Utilities, DB connection (db.ts), schema (schema.ts)
scripts/              # Utility scripts (seed.ts for database seeding)
public/               # Static assets
```

## Key Architecture Decisions

- **Path alias:** `@/*` maps to the project root (configured in `tsconfig.json`)
- **Database:** `lib/db.ts` is a factory that returns SQLite or PostgreSQL connection depending on `DATABASE_URL` env var
- **Schema:** Single `products` table defined in `lib/schema.ts` via Drizzle ORM
- **Cart:** Client-side only via Zustand store in `hooks/use-cart.ts`, no server-side cart

## Code Style

- ESLint 9 flat config with `next/core-web-vitals` and `next/typescript` presets
- No Prettier configured — follow existing formatting conventions
- Use TypeScript strict mode; avoid `any` types
- Import paths use the `@/` alias (e.g., `import { db } from "@/lib/db"`)

## Database

- Dev: SQLite database at `./sqlite.db`
- Prod: PostgreSQL via `DATABASE_URL` environment variable
- Seed data: `bun run scripts/seed.ts`
- Drizzle config: `drizzle.config.ts`
