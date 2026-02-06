# CLAUDE.md

## Project Overview

BunStore is a modern e-commerce web application built with Next.js, TypeScript, and Bun.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 5 (strict mode)
- **Runtime**: Bun
- **Database**: SQLite (local) / PostgreSQL via Neon (production)
- **ORM**: Drizzle ORM
- **Styling**: Tailwind CSS v4, class-variance-authority, clsx, tailwind-merge
- **State Management**: Zustand (cart store with localStorage persistence)
- **UI**: Radix UI primitives, Lucide React icons

## Commands

```bash
bun run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
bun scripts/seed.ts  # Seed database with sample products
```

## Project Structure

```
app/                  # Next.js App Router pages
  (shop)/             # Shop route group (home, about, products)
  cart/               # Shopping cart page
  checkout/           # Checkout page
  layout.tsx          # Root layout
components/           # React components
  ui/                 # Reusable UI primitives (button, card, badge, input)
hooks/                # Custom React hooks (use-cart.ts)
lib/                  # Utilities and database
  schema.ts           # Drizzle ORM database schema
  db.ts               # Database connection setup
  utils.ts            # Utility functions (cn helper)
scripts/              # Development scripts (seed.ts)
```

## Database

Single `products` table with fields: id, name, slug (unique), description, price, image, category, rating, createdAt.

Database driver is selected based on the `DATABASE_URL` environment variable:
- If set: uses Neon PostgreSQL (`@neondatabase/serverless`)
- If not set: uses local SQLite (`better-sqlite3`)

## Code Conventions

- Path alias: `@/*` maps to the project root
- UI components use CVA (class-variance-authority) for variant styling
- `cn()` utility from `lib/utils.ts` for merging Tailwind classes
- Components handle hydration by guarding client state with `useState` + `useEffect`
- Product images use emoji characters, not image files
- ESLint configured with Next.js core web vitals and TypeScript rules

## Linting

ESLint is configured in `eslint.config.mjs` using Next.js recommended rules. Run with:

```bash
npm run lint
```

Ignored directories: `.next/`, `out/`, `build/`

## Testing

No test framework is currently configured.
