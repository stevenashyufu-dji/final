# CLAUDE.md — BunStore Codebase Guide

This file documents the codebase structure, conventions, and development workflows for AI assistants working on this project.

---

## Project Overview

**BunStore** is a modern, full-stack e-commerce web application built with the Bun runtime and Next.js App Router. It features server-side rendered product pages, a client-side cart with persistence, and a flexible database layer that runs SQLite locally and PostgreSQL (Neon) in production.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Bun |
| Framework | Next.js 16.1.1 (App Router) |
| Language | TypeScript 5 (strict mode) |
| UI | React 19.2.3 + Shadcn/UI primitives |
| Styling | Tailwind CSS v4 |
| ORM | Drizzle ORM |
| DB (dev) | SQLite via `bun:sqlite` + `better-sqlite3` |
| DB (prod) | PostgreSQL via Neon (`@neondatabase/serverless`) |
| State | Zustand v5 (localStorage persistence) |
| Icons | Lucide React |
| Package Manager | Bun (use `bun` for all installs and scripts) |

---

## Repository Structure

```
/
├── app/                        # Next.js App Router
│   ├── (shop)/                 # Route group — shared shop layout
│   │   ├── page.tsx            # Home page (hero + featured products)
│   │   ├── about/page.tsx      # About page (tech stack info)
│   │   └── products/
│   │       ├── page.tsx        # All products grid
│   │       └── [slug]/page.tsx # Product detail page
│   ├── cart/page.tsx           # Shopping cart (client component)
│   ├── checkout/page.tsx       # Checkout form (client component)
│   ├── layout.tsx              # Root layout (includes SiteHeader)
│   ├── globals.css             # Global Tailwind + CSS variable definitions
│   └── favicon.ico
├── components/
│   ├── ui/                     # Low-level, reusable UI primitives
│   │   ├── button.tsx          # Button with variants (default, secondary, outline, ghost, destructive, link)
│   │   ├── card.tsx            # Card container (CardHeader, CardTitle, CardDescription, CardContent, CardFooter)
│   │   ├── input.tsx           # Styled input field
│   │   └── badge.tsx           # Badge component (placeholder)
│   ├── add-to-cart-button.tsx  # "Add to Cart" client button with feedback
│   └── site-header.tsx         # Sticky navigation with live cart count badge
├── hooks/
│   └── use-cart.ts             # Zustand cart store (persisted to localStorage)
├── lib/
│   ├── db.ts                   # Database connection (SQLite or Postgres, determined at runtime)
│   ├── schema.ts               # Drizzle ORM table definitions and TypeScript types
│   └── utils.ts                # `cn()` utility for merging Tailwind class names
├── scripts/
│   └── seed.ts                 # Seeds the database with 6 sample products
├── public/                     # Static assets
├── drizzle.config.ts           # Drizzle Kit configuration
├── next.config.ts              # Next.js config (bun:sqlite as server external)
├── tsconfig.json               # TypeScript config (strict, path alias @/*)
├── eslint.config.mjs           # ESLint 9 flat config
├── postcss.config.mjs          # PostCSS (Tailwind CSS v4)
├── bun.lock                    # Bun lockfile (commit this)
└── sqlite.db                   # Local SQLite database (git-ignored)
```

---

## Development Commands

Always use `bun` as the package manager — never `npm` or `yarn`.

```bash
# Install dependencies
bun install

# Start development server (uses Bun runtime with Next.js)
bun dev

# Build for production
bun run build

# Start production server
bun run start

# Run ESLint
bun run lint

# Seed the local SQLite database with sample products
bun run scripts/seed.ts

# Drizzle ORM migrations
bunx drizzle-kit generate   # Generate migration files
bunx drizzle-kit migrate    # Apply migrations
bunx drizzle-kit push       # Push schema directly (dev only)
bunx drizzle-kit studio     # Open Drizzle Studio (DB browser)
```

---

## Database

### Dual-Database Strategy

The database connection in `lib/db.ts` auto-selects the adapter at runtime:

- **No `DATABASE_URL` env var** → SQLite (`sqlite.db` in project root) using `bun:sqlite`
- **`DATABASE_URL` is set** → Neon PostgreSQL using `@neondatabase/serverless`

Both adapters are wrapped by Drizzle ORM, so query syntax is identical in application code.

### Schema (`lib/schema.ts`)

The `products` table:

| Column | Type | Notes |
|---|---|---|
| `id` | integer | Primary key, auto-increment |
| `name` | text | Required |
| `slug` | text | Required, unique — used in URLs |
| `description` | text | Required |
| `price` | real | Float, stored in dollars |
| `image` | text | Emoji placeholder (e.g., `🎧`) |
| `category` | text | Defaults to `'General'` |
| `rating` | real | Defaults to `0` |
| `createdAt` | integer (timestamp) | Auto-set on insert |

Exported types: `Product` (select), `NewProduct` (insert).

### Drizzle Config (`drizzle.config.ts`)

Mirrors the dual-database logic — uses `postgresql` dialect when `DATABASE_URL` is present, otherwise `sqlite`. Schema path is always `./lib/schema.ts`.

---

## Architecture Conventions

### Server vs. Client Components

- **Server components** (default): Pages in `app/(shop)/` and `app/(shop)/products/` fetch data directly from the database and render HTML.
- **Client components** (`'use client'`): `cart/page.tsx`, `checkout/page.tsx`, `SiteHeader`, `AddToCartButton`. These use hooks and browser APIs.
- **Hydration safety**: Client components that read from `localStorage` (e.g., cart count in header) must guard with a `mounted` state check to avoid SSR/client hydration mismatches.

### Routing

- The `(shop)` directory is a route group — it applies a shared layout without adding a URL segment.
- Product URLs are slug-based: `/products/[slug]`.
- Cart and checkout live outside the `(shop)` group but still use the root layout.

### State Management

The cart is managed by a Zustand store in `hooks/use-cart.ts`:

```ts
import { useCart } from '@/hooks/use-cart';
const { items, addItem, removeItem, clearCart, getFormattedTotalPrice } = useCart();
```

- Cart state persists to `localStorage` automatically.
- `addItem(product)` increments quantity if the product already exists.
- `getFormattedTotalPrice()` returns a formatted USD string.

### Styling

- **Tailwind CSS v4** — utility classes only; no custom CSS beyond the variables in `globals.css`.
- CSS custom properties for the theme (colors, radius, etc.) are defined in `globals.css` under `:root` and `.dark`.
- Use the `cn()` helper from `lib/utils.ts` to conditionally merge class names: `cn('base-class', condition && 'conditional-class')`.
- Shadcn/UI component primitives (`components/ui/`) use `class-variance-authority` (CVA) for variant-based styling.

### Path Aliases

The `@/` alias maps to the project root. Use it everywhere instead of relative paths:

```ts
import { db } from '@/lib/db';
import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/ui/button';
```

---

## Key Conventions

1. **Package manager**: Always `bun` — never `npm`/`yarn`/`pnpm`.
2. **TypeScript**: Strict mode is enabled. No `any` types without an ESLint suppression comment and justification. Prefer inferred types from Drizzle (`Product`, `NewProduct`).
3. **No test suite**: There are currently no tests. Do not add a test runner without discussing it first.
4. **No API routes**: The app uses direct database calls in server components. There are no `app/api/` routes.
5. **No auth**: There is no authentication or user system.
6. **Images**: Products use emoji strings as image placeholders, not actual image files.
7. **Commit messages**: Use conventional commit prefixes (`feat:`, `fix:`, `chore:`, etc.). The project has mixed English/Chinese commit history — English is preferred going forward.
8. **ESLint**: Run `bun run lint` before committing. Config is in `eslint.config.mjs` using the flat config format (ESLint 9).

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | Optional | Neon PostgreSQL connection string. When absent, SQLite is used. |

Create a `.env.local` file for local overrides (it is git-ignored by default via `.gitignore`'s `.env*` pattern).

---

## Adding New Features — Common Patterns

### Add a new page

1. Create `app/<route>/page.tsx`.
2. If it needs database data, make it a server component (no `'use client'`).
3. If it needs interactivity or hooks, add `'use client'` at the top.

### Add a new database column

1. Edit `lib/schema.ts`.
2. Run `bunx drizzle-kit push` (dev) or `bunx drizzle-kit generate && bunx drizzle-kit migrate` (production).

### Add a new UI component

1. Place reusable, stateless UI primitives in `components/ui/`.
2. Place feature-specific components in `components/` directly.
3. Use CVA for variant-based styling, consistent with existing components.

---

## Known Limitations

- The checkout page has a placeholder payment section — no real payment gateway is integrated.
- No CI/CD pipeline is configured.
- No Docker setup exists.
- Product images are emoji strings, not real image assets.
- No user authentication or session management.
