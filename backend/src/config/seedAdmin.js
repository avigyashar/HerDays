import bcrypt from "bcryptjs";
import { upsertAdmin } from "../models/userModel.js";

export async function seedAdmin() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) return console.log("ADMIN_EMAIL or ADMIN_PASSWORD not set, skipping admin seed");
  if (password.length < 8) throw new Error("ADMIN_PASSWORD must be at least 8 characters");
  await upsertAdmin("Admin", email, await bcrypt.hash(password, 10));
  console.log(`Admin account ready for ${email}`);
}
