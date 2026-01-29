
import * as schema from './schema';

// We use a flexible type for the database to support both SQLite and Postgres
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let db: any;

if (process.env.DATABASE_URL) {
    // Production: Use Neon (Postgres)
    // We use require to avoid build-time errors when packages are missing locally
    // You must install: npm install @neondatabase/serverless drizzle-orm
    const { neon } = require("@neondatabase/serverless");
    const { drizzle } = require("drizzle-orm/neon-http");

    const sql = neon(process.env.DATABASE_URL);
    db = drizzle(sql, { schema });
} else {
    // Development: Use Bun SQLite
    // This block runs only when no DATABASE_URL is present (local dev)
    const { Database } = require("bun:sqlite");
    const { drizzle } = require("drizzle-orm/bun-sqlite");

    const sqlite = new Database('sqlite.db');
    db = drizzle(sqlite, { schema });
}

export { db };
