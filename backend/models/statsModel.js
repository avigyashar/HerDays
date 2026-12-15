import pool from "../config/db.js";

// Anonymous totals only. No query here returns an individual user's logs.
export async function getTotals() {
  const { rows } = await pool.query(`
    SELECT
      (SELECT COUNT(*) FROM users WHERE role = 'user')::int AS accounts,
      (SELECT COUNT(*) FROM period_logs)::int AS logs,
      (SELECT COUNT(*) FROM (SELECT user_id FROM period_logs GROUP BY user_id HAVING COUNT(*) >= 3) t)::int AS active_accounts`);
  return rows[0];
}
