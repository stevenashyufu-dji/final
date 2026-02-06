# CLAUDE.md

## Project Overview

BunStore is a Next.js 16 e-commerce application built with Bun, TypeScript, and Tailwind CSS 4. It features product browsing, a shopping cart with Zustand state management, and checkout flow.

## Commands

- **Dev server:** `bun run dev`
- **Build:** `bun run build`
- **Lint:** `bun run lint` (ESLint 9 with Next.js + TypeScript rules)
- **Seed database:** `bun run scripts/seed.ts`

There is no test framework configured yet.

## Architecture

- **Runtime:** Bun
- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS 4 with Shadcn/UI components
- **State Management:** Zustand (cart store with localStorage persistence)
- **ORM:** Drizzle ORM (SQLite in dev, PostgreSQL in production)
- **Database:** SQLite (`sqlite.db`) for local development

### Directory Structure

- `app/` — Next.js App Router pages and layouts
  - `app/(shop)/` — Route group for shop pages (home, about, products)
  - `app/cart/` — Shopping cart page
  - `app/checkout/` — Checkout page
- `components/` — Reusable React components
  - `components/ui/` — Shadcn/UI primitives (button, card, input, badge)
- `hooks/` — Custom React hooks (e.g., `use-cart.ts`)
- `lib/` — Utilities, database setup (`db.ts`), and Drizzle schema (`schema.ts`)
- `scripts/` — Database seed script
- `public/` — Static assets

### Key Patterns

- Path alias: `@/*` maps to project root (e.g., `import { cn } from "@/lib/utils"`)
- Client components use `"use client"` directive at file top
- Server components are the default (no directive needed)

## Code Style

- **Files:** kebab-case (`add-to-cart-button.tsx`, `use-cart.ts`)
- **Components:** PascalCase (`SiteHeader`, `AddToCartButton`)
- **Functions/variables:** camelCase
- **Types/interfaces:** PascalCase (`CartItem`, `CartStore`)
- **Indentation:** 2 spaces
- **Imports:** Use `@/` path alias for all project imports
