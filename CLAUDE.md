# CLAUDE.md

## Project Overview

BunStore — a full-stack e-commerce web application built with Next.js 16, React 19, and Bun.

## Tech Stack

- **Runtime/Package Manager**: Bun
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript (strict mode)
- **Database**: SQLite (local dev via better-sqlite3) / PostgreSQL (prod via @neondatabase/serverless)
- **ORM**: Drizzle ORM
- **Styling**: Tailwind CSS v4 with PostCSS
- **UI Components**: Shadcn/UI (Radix primitives + CVA)
- **State Management**: Zustand (cart state, persisted to localStorage)
- **Icons**: lucide-react

## Common Commands

```bash
bun install          # Install dependencies
bun run dev          # Start dev server (uses Bun runtime)
bun run build        # Production build (next build)
bun run start        # Start production server
bun run lint         # Run ESLint
```

## Project Structure

```
app/                  # Next.js App Router pages
  (shop)/             # Route group: home, about, products
  cart/               # Shopping cart page
  checkout/           # Checkout page
  layout.tsx          # Root layout with site header
components/           # Reusable React components
  ui/                 # Shadcn/UI primitives (button, card, input, badge)
lib/                  # Utilities and database
  db.ts               # Database connection (SQLite or Postgres based on DATABASE_URL)
  schema.ts           # Drizzle ORM schema definitions
  utils.ts            # Helpers (cn utility for class merging)
hooks/                # Custom React hooks
  use-cart.ts         # Zustand cart store
scripts/              # Utility scripts
  seed.ts             # Database seeding
```

## Code Conventions

- Path alias: `@/*` maps to the project root (e.g., `import { cn } from "@/lib/utils"`)
- Components use named exports
- UI components follow Shadcn/UI patterns with `class-variance-authority` for variants
- ESLint config: `eslint-config-next` with core-web-vitals and TypeScript rules
- No Prettier config — default formatting

## Environment Variables

- `DATABASE_URL` (optional): When set, connects to PostgreSQL (Neon). When absent, uses local SQLite (`sqlite.db`).

## Database

- Schema defined in `lib/schema.ts` using Drizzle ORM
- Config in `drizzle.config.ts`
- Seed data via `bun scripts/seed.ts`

## Notes

- No test framework is configured yet
- No CI/CD pipeline configured
- The `sqlite.db` file is present locally for development
