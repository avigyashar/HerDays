import pool from "../config/db.js";

const COLS = "id, title, body, source_url, image_path, created_at";
const fields = (a) => [a.title.trim(), a.body.trim(), a.source_url || null];

export async function findAll() {
  const { rows } = await pool.query(`SELECT ${COLS} FROM articles ORDER BY created_at DESC, id DESC`);
  return rows;
}

export async function create(article, imagePath) {
  const { rows } = await pool.query(
    `INSERT INTO articles (title, body, source_url, image_path) VALUES ($1, $2, $3, $4) RETURNING ${COLS}`,
    [...fields(article), imagePath]);
  return rows[0];
}

export async function update(id, article, imagePath) {
  const { rows } = await pool.query(
    `UPDATE articles SET title = $1, body = $2, source_url = $3, image_path = COALESCE($4, image_path) WHERE id = $5 RETURNING ${COLS}`,
    [...fields(article), imagePath, id]);
  return rows[0];
}

export async function findById(id) {
  const { rows } = await pool.query(`SELECT ${COLS} FROM articles WHERE id = $1`, [id]);
  return rows[0];
}

export async function remove(id) {
  const { rowCount } = await pool.query("DELETE FROM articles WHERE id = $1", [id]);
  return rowCount > 0;
}
