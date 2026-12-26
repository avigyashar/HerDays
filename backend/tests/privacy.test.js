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
let logId;

const log = { start_date: "2026-01-05" };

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
  await pool.query("TRUNCATE users RESTART IDENTITY CASCADE");
  server = app.listen(0);
  base = `http://localhost:${server.address().port}`;
  owner = await register("owner@example.com");
  other = await register("other@example.com");
  admin = await register("admin@example.com");
  await pool.query("UPDATE users SET role = 'admin' WHERE email = 'admin@example.com'");
  logId = (await request("/periods", { cookie: owner, body: log })).data.id;
});

after(async () => {
  server.close();
  await pool.end();
});

test("another user cannot list, change or delete a log", async () => {
  const list = await request("/periods", { cookie: other });
  const update = await request(`/periods/${logId}`, { cookie: other, body: log, method: "PUT" });
  const remove = await request(`/periods/${logId}`, { cookie: other, method: "DELETE" });

  assert.deepEqual(list.data, []);
  assert.equal(update.status, 404);
  assert.equal(remove.status, 404);
  assert.equal((await request("/periods", { cookie: owner })).data.length, 1);
});

test("the admin cannot use user health routes", async () => {
  assert.equal((await request("/periods", { cookie: admin })).status, 403);
});

test("admin totals contain numbers only", async () => {
  const { data } = await request("/admin/stats", { cookie: admin });
  assert.ok(Object.values(data).every((value) => typeof value === "number"));
});

test("a repeated start date is refused with a clear message", async () => {
  const res = await request("/periods", { cookie: owner, body: log });
  assert.equal(res.status, 409);
  assert.equal(res.data.message, "You already have a log for that start date");
});

test("an impossible date and an oversized id are rejected", async () => {
  const date = await request("/periods", { cookie: owner, body: { start_date: "2026-02-30" } });
  const id = await request("/periods/99999999999", { cookie: owner, method: "DELETE" });
  assert.equal(date.status, 400);
  assert.equal(id.status, 400);
});

test("security headers are set", async () => {
  const res = await request("/auth/me", { cookie: owner });
  assert.equal(res.headers.get("x-content-type-options"), "nosniff");
});

test("repeated wrong passwords are blocked", async () => {
  const body = { email: "owner@example.com", password: "wrong-password1" };
  for (let attempt = 0; attempt < 10; attempt++) {
    assert.equal((await request("/auth/login", { body })).status, 401);
  }
  assert.equal((await request("/auth/login", { body })).status, 429);
});

test("estimates use only the logged-in user's cycles", async () => {
  await request("/periods", { cookie: owner, body: { start_date: "2026-02-02" } });
  assert.ok((await request("/predictions", { cookie: owner })).data.prediction);
  assert.deepEqual((await request("/predictions", { cookie: other })).data, { prediction: null, alerts: [] });
  assert.equal((await request("/predictions", { cookie: admin })).status, 403);
});

test("symptom entries are private to their owner", async () => {
  await pool.query("TRUNCATE symptoms RESTART IDENTITY CASCADE");
  const symptom = { name_en: "Headache", name_ne: "टाउको दुखाइ", category: "symptom" };
  const { data } = await request("/admin/symptoms", { cookie: admin, body: symptom });
  const body = { entries: [{ symptom_id: data.id, severity: 2 }] };
  const path = "/symptom-logs/2026-01-05";

  assert.equal((await request(path, { cookie: owner, body, method: "PUT" })).status, 200);
  assert.equal((await request(path, { cookie: owner })).data.length, 1);
  assert.deepEqual((await request(path, { cookie: other })).data, []);
  assert.equal((await request(path, { cookie: admin })).status, 403);
  assert.equal((await request("/admin/symptoms", { cookie: owner, body: symptom })).status, 403);
});

test("a future start date is refused", async () => {
  const res = await request("/periods", { cookie: owner, body: { start_date: "2999-01-01" } });
  assert.equal(res.status, 400);
});
