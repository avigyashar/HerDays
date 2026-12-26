import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { registerForm } from "./helpers.js";
import app from "../src/app.js";
import pool from "../src/config/db.js";
import { initDb } from "../src/config/initDb.js";

let server;
let base;
let owner;
let other;
let admin;

async function request(path, { cookie, body, method = body ? "POST" : "GET" } = {}) {
  const res = await fetch(`${base}/api${path}`, {
    method,
    headers: { "Content-Type": "application/json", ...(cookie && { Cookie: cookie }) },
    body: body && JSON.stringify(body),
  });
  return { status: res.status, headers: res.headers, data: await res.json() };
}

async function register(email) {
  const res = await fetch(`${base}/api/auth/register`, { method: "POST", body: registerForm(email) });
  return res.headers.get("set-cookie").split(";")[0];
}

before(async () => {
  assert.ok(process.env.DB_NAME.endsWith("_test"), "Refusing to empty a non-test database");
  await initDb();
  await pool.query("TRUNCATE users, observances, articles, symptoms RESTART IDENTITY CASCADE");
  server = app.listen(0);
  base = `http://localhost:${server.address().port}`;
  owner = await register("owner@example.com");
  other = await register("other@example.com");
  admin = await register("admin@example.com");
  await pool.query("UPDATE users SET role = 'admin' WHERE email = 'admin@example.com'");
});

after(async () => {
  server.close();
  await pool.end();
});

test("only an admin manages observances, and follows are per user", async () => {
  const body = { title: "Test day", ad_date: "", description: "" };
  assert.equal((await request("/observances", { cookie: owner, body })).status, 403);
  const { status, data } = await request("/observances", { cookie: admin, body });
  assert.equal(status, 201);
  assert.equal(data.ad_date, null);

  const follow = `/observances/${data.id}/follow`;
  assert.equal((await request(follow, { cookie: owner, method: "POST" })).status, 201);
  assert.equal((await request(follow, { cookie: owner, method: "POST" })).status, 409);
  assert.equal((await request("/observances", { cookie: owner })).data[0].followed, true);
  assert.equal((await request("/observances", { cookie: other })).data[0].followed, false);
  assert.equal((await request(follow, { cookie: owner, method: "DELETE" })).status, 200);
  assert.equal((await request(`/observances/${data.id}`, { cookie: admin, method: "DELETE" })).status, 200);
});

test("only an admin writes articles, and links must be web links", async () => {
  const body = { title: "Title", body: "Text", source_url: "javascript:alert(1)" };
  assert.equal((await request("/articles", { cookie: admin, body })).status, 400);
  body.source_url = "https://example.com";
  assert.equal((await request("/articles", { cookie: owner, body })).status, 403);
  assert.equal((await request("/articles", { cookie: admin, body })).status, 201);
  assert.equal((await request("/articles", { cookie: owner })).data.length, 1);
});

test("symptom history and delete stay with their owner", async () => {
  const symptom = { name_en: "Cramps", name_ne: "पेट दुखाइ", category: "symptom" };
  const { data } = await request("/admin/symptoms", { cookie: admin, body: symptom });
  const path = "/symptom-logs/2026-01-05";
  await request(path, { cookie: owner, body: { entries: [{ symptom_id: data.id, severity: 1 }] }, method: "PUT" });

  assert.deepEqual((await request("/symptom-logs", { cookie: other })).data, []);
  assert.equal((await request(path, { cookie: other, method: "DELETE" })).status, 404);
  assert.equal((await request("/symptom-logs", { cookie: admin })).status, 403);

  const removed = await request(`/admin/symptoms/${data.id}`, { cookie: admin, method: "DELETE" });
  assert.match(removed.data.message, /hidden/);
  assert.equal((await request("/symptom-logs", { cookie: owner })).data.length, 1);
  assert.equal((await request(path, { cookie: owner, method: "DELETE" })).status, 200);
});

test("profile edits change only the logged-in account", async () => {
  const res = await request("/profile", { cookie: owner, method: "PUT", body: { name: "New", email: "owner@example.com", role: "admin" } });
  assert.equal(res.data.user.name, "New");
  assert.equal(res.data.user.role, "user");
  const taken = await request("/profile", { cookie: owner, method: "PUT", body: { name: "New", email: "other@example.com" } });
  assert.equal(taken.status, 409);
});
