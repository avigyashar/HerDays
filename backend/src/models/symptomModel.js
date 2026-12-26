import pool from "../config/db.js";

export async function findAll({ activeOnly }) {
  const { rows } = await pool.query(
    "SELECT id, name_en, name_ne, category, active FROM symptoms WHERE active OR NOT $1 ORDER BY category, name_en",
    [activeOnly]);
  return rows;
}

export async function create({ name_en, name_ne, category }) {
  const { rows } = await pool.query(
    "INSERT INTO symptoms (name_en, name_ne, category) VALUES ($1, $2, $3) RETURNING *",
    [name_en.trim(), name_ne.trim(), category]);
  return rows[0];
}

export async function setActive(id, active) {
  const { rows } = await pool.query("UPDATE symptoms SET active = $1 WHERE id = $2 RETURNING *", [active, id]);
  return rows[0];
}

export async function update(id, { name_en, name_ne, category }) {
  const { rows } = await pool.query(
    "UPDATE symptoms SET name_en = $1, name_ne = $2, category = $3 WHERE id = $4 RETURNING *",
    [name_en.trim(), name_ne.trim(), category, id]);
  return rows[0];
}

// A symptom that appears in someone's entry is hidden, so no entry is ever lost.
export async function remove(id) {
  const deleted = await pool.query(
    "DELETE FROM symptoms WHERE id = $1 AND NOT EXISTS (SELECT 1 FROM symptom_logs WHERE symptom_id = $1)", [id]);
  if (deleted.rowCount > 0) return "deleted";
  return (await setActive(id, false)) ? "hidden" : null;
}
