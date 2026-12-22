import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema.ts";

// Matches docker-compose.yml; override with DATABASE_URL for any other database.
export const DEFAULT_DATABASE_URL = "postgres://sf6:sf6@localhost:5433/sf6";

// One connection pool per process, reused across dev hot reloads.
const globalForDb = globalThis as unknown as { sql?: postgres.Sql };
const sql = (globalForDb.sql ??= postgres(process.env.DATABASE_URL ?? DEFAULT_DATABASE_URL));

export const db = drizzle(sql, { schema });
export const closeDb = () => sql.end();
