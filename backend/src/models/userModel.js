import pool from "../config/db.js";

const SAFE = "id, name, email, role, avatar_path, created_at";

export async function findUserByEmail(email) {
  const { rows } = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
  return rows[0];
}

export async function findUserById(id) {
  const { rows } = await pool.query(`SELECT ${SAFE} FROM users WHERE id = $1`, [id]);
  return rows[0];
}

// An existing account with this email becomes an admin and keeps its password.
export async function upsertAdmin(name, email, passwordHash) {
  await pool.query(
    `INSERT INTO users (name, email, password_hash, role) VALUES ($1, $2, $3, 'admin')
     ON CONFLICT (email) DO UPDATE SET role = 'admin'`, [name, email, passwordHash]);
}

export async function updateProfile(id, name, email) {
  const { rows } = await pool.query(
    `UPDATE users SET name = $1, email = $2 WHERE id = $3 RETURNING ${SAFE}`, [name, email, id]);
  return rows[0];
}

export async function setAvatar(id, avatarPath) {
  const { rows } = await pool.query(`UPDATE users SET avatar_path = $1 WHERE id = $2 RETURNING ${SAFE}`, [avatarPath, id]);
  return rows[0];
}

export async function createUserWithAvatar(name, email, passwordHash, avatarPath) {
  const { rows } = await pool.query(
    `INSERT INTO users (name, email, password_hash, avatar_path) VALUES ($1, $2, $3, $4) RETURNING ${SAFE}`,
    [name, email, passwordHash, avatarPath]);
  return rows[0];
}

export async function findAllUsers() {
  const { rows } = await pool.query(`SELECT ${SAFE} FROM users ORDER BY created_at DESC, id DESC`);
  return rows;
}

export async function findPasswordHash(id) {
  const { rows } = await pool.query("SELECT password_hash FROM users WHERE id = $1", [id]);
  return rows[0]?.password_hash;
}

export async function setPassword(id, passwordHash) {
  await pool.query("UPDATE users SET password_hash = $1 WHERE id = $2", [passwordHash, id]);
}
