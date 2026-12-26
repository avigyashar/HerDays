import pool from "../config/db.js";

const COLS = "id, title, to_char(ad_date, 'YYYY-MM-DD') AS ad_date, description, image_path";
const fields = (o) => [o.title.trim(), o.ad_date || null, o.description?.trim() || null];

export async function findAll(userId) {
  const { rows } = await pool.query(
    `SELECT ${COLS}, EXISTS (SELECT 1 FROM observance_follows f
       WHERE f.observance_id = o.id AND f.user_id = $1) AS followed
     FROM observances o ORDER BY o.ad_date NULLS LAST, o.id`, [userId]);
  return rows;
}

export async function findById(id) {
  const { rows } = await pool.query(`SELECT ${COLS} FROM observances WHERE id = $1`, [id]);
  return rows[0];
}

export async function create(observance, imagePath) {
  const { rows } = await pool.query(
    `INSERT INTO observances (title, ad_date, description, image_path) VALUES ($1, $2, $3, $4) RETURNING ${COLS}`,
    [...fields(observance), imagePath]);
  return rows[0];
}

export async function update(id, observance, imagePath) {
  const { rows } = await pool.query(
    `UPDATE observances SET title = $1, ad_date = $2, description = $3, image_path = COALESCE($4, image_path) WHERE id = $5 RETURNING ${COLS}`,
    [...fields(observance), imagePath, id]);
  return rows[0];
}

export async function remove(id) {
  const { rowCount } = await pool.query("DELETE FROM observances WHERE id = $1", [id]);
  return rowCount > 0;
}

export async function follow(userId, id) {
  await pool.query("INSERT INTO observance_follows (user_id, observance_id) VALUES ($1, $2)", [userId, id]);
}

export async function unfollow(userId, id) {
  const { rowCount } = await pool.query(
    "DELETE FROM observance_follows WHERE user_id = $1 AND observance_id = $2", [userId, id]);
  return rowCount > 0;
}
