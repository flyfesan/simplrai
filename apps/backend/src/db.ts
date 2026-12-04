import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { getServerEnv } from "@/core/env";
import * as schema from "@/models/index";

const pool = new Pool({
  connectionString: getServerEnv().DATABASE_URL,
});

export const db = drizzle(pool, { schema });
export { pool };
