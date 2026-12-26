import { readFile } from "node:fs/promises";
import pool from "./db.js";
import { seedObservances, repairObservances } from "./seedObservances.js";
import { seedAdmin } from "./seedAdmin.js";

// Safe to run on every start: it only creates what is missing.
export async function initDb() {
  const schema = await readFile(new URL("../../db/schema.sql", import.meta.url), "utf8");
  const client = await pool.connect();
  const warn = (notice) => notice.severity === "WARNING" && console.warn(notice.message);
  client.on("notice", warn);
  try {
    // The old sample list is copied in once, when the observances table is first made.
    const { rows } = await client.query("SELECT to_regclass('observances') IS NULL AS first_run");
    await client.query(schema);
    // An empty symptom list means nobody can save an entry, so the starter list is added.
    const symptoms = await client.query("SELECT COUNT(*)::int AS total FROM symptoms");
    if (symptoms.rows[0].total === 0)
      await client.query(await readFile(new URL("../../db/seed_symptoms.sql", import.meta.url), "utf8"));
    await client.query("BEGIN");
    try {
      if (rows[0].first_run) await seedObservances(client);
      else await repairObservances(client);
      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    }
  } finally {
    client.off("notice", warn);
    client.release();
  }
  await seedAdmin();
}
