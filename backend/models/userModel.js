import pool from "../config/db.js";

const SAFE = "id, name, email, role, created_at";

export async function createUser(name, email, passwordHash) {
  const { rows } = await pool.query(
    `INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING ${SAFE}`,
    [name, email, passwordHash]
  );
  return rows[0];
}

export async function findUserByEmail(email) {
  const { rows } = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
  return rows[0];
}

export async function findUserById(id) {
  const { rows } = await pool.query(`SELECT ${SAFE} FROM users WHERE id = $1`, [id]);
  return rows[0];
}
