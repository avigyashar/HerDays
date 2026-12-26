import pool from "../config/db.js";

// to_char keeps DATE columns as plain "YYYY-MM-DD" text, so time zones cannot shift them.
const COLS = `id, to_char(start_date, 'YYYY-MM-DD') AS start_date,
  to_char(end_date, 'YYYY-MM-DD') AS end_date, flow, symptoms, notes`;

const fields = (p) => [p.start_date, p.end_date || null, p.flow || null, p.symptoms?.trim() || null, p.notes?.trim() || null];

export async function findByUser(userId) {
  const { rows } = await pool.query(
    `SELECT ${COLS} FROM period_logs WHERE user_id = $1 ORDER BY start_date DESC`, [userId]);
  return rows;
}

export async function create(userId, log) {
  const { rows } = await pool.query(
    `INSERT INTO period_logs (start_date, end_date, flow, symptoms, notes, user_id)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING ${COLS}`, [...fields(log), userId]);
  return rows[0];
}

export async function update(id, userId, log) {
  const { rows } = await pool.query(
    `UPDATE period_logs SET start_date = $1, end_date = $2, flow = $3, symptoms = $4, notes = $5
     WHERE id = $6 AND user_id = $7 RETURNING ${COLS}`, [...fields(log), id, userId]);
  return rows[0];
}

export async function remove(id, userId) {
  const { rowCount } = await pool.query("DELETE FROM period_logs WHERE id = $1 AND user_id = $2", [id, userId]);
  return rowCount > 0;
}
