import pool from "../config/db.js";
import { AppError } from "../utils/AppError.js";

export async function findByDate(userId, date) {
  const { rows } = await pool.query(
    "SELECT symptom_id, severity FROM symptom_logs WHERE user_id = $1 AND log_date = $2", [userId, date]);
  return rows;
}

// Entries for retired symptoms are kept, because the form no longer shows them.
export async function replaceDay(userId, date, entries) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query(
      `DELETE FROM symptom_logs WHERE user_id = $1 AND log_date = $2
       AND symptom_id IN (SELECT id FROM symptoms WHERE active)`, [userId, date]);
    for (const { symptom_id, severity } of entries) {
      const { rowCount } = await client.query(
        `INSERT INTO symptom_logs (user_id, symptom_id, log_date, severity)
         SELECT $1, id, $3, $4 FROM symptoms WHERE id = $2 AND active`, [userId, symptom_id, date, severity]);
      if (rowCount === 0) throw new AppError("That symptom is not on the list", 400);
    }
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

// Newest day first. Hidden symptoms are included, because these are the user's own records.
export async function findHistory(userId) {
  const { rows } = await pool.query(
    `SELECT to_char(l.log_date, 'YYYY-MM-DD') AS date,
       json_agg(json_build_object('symptom_id', s.id, 'name', s.name_en, 'severity', l.severity) ORDER BY s.name_en) AS entries
     FROM symptom_logs l JOIN symptoms s ON s.id = l.symptom_id
     WHERE l.user_id = $1 GROUP BY l.log_date ORDER BY l.log_date DESC`, [userId]);
  return rows;
}

export async function removeDay(userId, date) {
  const { rowCount } = await pool.query("DELETE FROM symptom_logs WHERE user_id = $1 AND log_date = $2", [userId, date]);
  return rowCount > 0;
}
