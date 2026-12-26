import bcrypt from "bcryptjs";
import { createUserWithAvatar, findUserByEmail } from "../models/userModel.js";
import { COOKIE_NAME, cookieOptions, signToken } from "../utils/token.js";
import { AppError } from "../utils/AppError.js";

function sendSession(res, user, status) {
  res.cookie(COOKIE_NAME, signToken(user.id), { ...cookieOptions, maxAge: 86400000 });
  const { password_hash, ...safe } = user;
  res.status(status).json({ user: safe });
}

export async function register(req, res) {
  const { name, email, password } = req.body;
  if (!req.file) throw new AppError("Add a profile picture", 400);
  const hash = await bcrypt.hash(password, 10);
  sendSession(res, await createUserWithAvatar(name.trim(), email.toLowerCase(), hash, `avatars/${req.file.filename}`), 201);
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = await findUserByEmail(email.toLowerCase());
  if (!user || !(await bcrypt.compare(password, user.password_hash)))
    throw new AppError("Wrong email or password", 401);
  sendSession(res, user, 200);
}

export function me(req, res) {
  res.json({ user: req.user });
}

export function logout(req, res) {
  res.clearCookie(COOKIE_NAME, cookieOptions).json({ message: "Logged out" });
}
