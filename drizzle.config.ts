import { defineConfig } from 'drizzle-kit';
import * as dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
    schema: './lib/schema.ts',
    out: './drizzle',
    dialect: process.env.DATABASE_URL ? 'postgresql' : 'sqlite',
    dbCredentials: process.env.DATABASE_URL
        ? { url: process.env.DATABASE_URL }
        : { url: './sqlite.db' },
});
