import { Pool } from "pg";

export const db = new Pool({
  connectionString: "postgresql://neondb_owner:npg_gry1j3qiGHsY@ep-blue-flower-a1g0rk9f-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
});
