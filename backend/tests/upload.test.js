import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { readdir } from "node:fs/promises";
import app from "../src/app.js";
import pool from "../src/config/db.js";
import { initDb } from "../src/config/initDb.js";
import { PNG, registerForm } from "./helpers.js";

let server;
let base;
const count = async () => (await readdir("uploads/avatars")).length;
const register = (form) => fetch(`${base}/api/auth/register`, { method: "POST", body: form });

before(async () => {
  assert.ok(process.env.DB_NAME.endsWith("_test"), "Refusing to empty a non-test database");
  await initDb();
  await pool.query("TRUNCATE users RESTART IDENTITY CASCADE");
  server = app.listen(0);
  base = `http://localhost:${server.address().port}`;
});

after(async () => {
  const { rows } = await pool.query("SELECT avatar_path FROM users");
  const { removeUpload } = await import("../src/utils/files.js");
  for (const row of rows) await removeUpload(row.avatar_path);
  server.close();
  await pool.end();
});

test("bad or missing pictures are refused and leave no file behind", async () => {
  const before = await count();
  assert.equal((await register(registerForm("a@example.com", null))).status, 400);
  assert.equal((await register(registerForm("a@example.com", Buffer.from("not an image")))).status, 400);
  assert.equal((await register(registerForm("a@example.com", PNG, "image/gif"))).status, 400);
  const big = Buffer.concat([PNG, Buffer.alloc(2 * 1024 * 1024)]);
  assert.equal((await register(registerForm("a@example.com", big))).status, 400);
  assert.equal(await count(), before);
});

test("replacing a picture removes the old file, and a user needs one", async () => {
  const res = await register(registerForm("b@example.com"));
  const Cookie = res.headers.get("set-cookie").split(";")[0];
  const before = await count();
  const form = new FormData();
  form.set("avatar", new Blob([PNG], { type: "image/png" }), "new.png");
  const put = await fetch(`${base}/api/profile/avatar`, { method: "PUT", headers: { Cookie }, body: form });
  assert.equal(put.status, 200);
  assert.equal(await count(), before);
  const removal = await fetch(`${base}/api/profile/avatar`, { method: "DELETE", headers: { Cookie } });
  assert.equal(removal.status, 403);

  await pool.query("UPDATE users SET avatar_path = NULL WHERE email = 'b@example.com'");
  assert.equal((await fetch(`${base}/api/periods`, { headers: { Cookie } })).status, 403);
  assert.equal((await fetch(`${base}/api/auth/me`, { headers: { Cookie } })).status, 200);
});

test("a password change needs the current password", async () => {
  const res = await register(registerForm("c@example.com"));
  const Cookie = res.headers.get("set-cookie").split(";")[0];
  const send = async (path, body, method = "PUT") =>
    (await fetch(`${base}/api${path}`, { method, headers: { Cookie, "Content-Type": "application/json" }, body: JSON.stringify(body) })).status;
  assert.equal(await send("/profile/password", { currentPassword: "wrong-pass1", newPassword: "password2" }), 400);
  assert.equal(await send("/profile/password", { currentPassword: "password1", newPassword: "password2" }), 200);
  assert.equal(await send("/auth/login", { email: "c@example.com", password: "password2" }, "POST"), 200);
});
