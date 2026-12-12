import bcrypt from "bcryptjs";
import { createUser, findUserByEmail, findUserById } from "../models/userModel.js";
import { COOKIE_NAME, cookieOptions, signToken } from "../utils/token.js";
import { AppError } from "../utils/AppError.js";

function sendSession(res, user, status) {
  res.cookie(COOKIE_NAME, signToken(user.id), { ...cookieOptions, maxAge: 86400000 });
  const { password_hash, ...safe } = user;
  res.status(status).json({ user: safe });
}

export async function register(req, res) {
  const { name, email, password } = req.body;
  const hash = await bcrypt.hash(password, 10);
  sendSession(res, await createUser(name.trim(), email.toLowerCase(), hash), 201);
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = await findUserByEmail(email.toLowerCase());
  if (!user || !(await bcrypt.compare(password, user.password_hash)))
    throw new AppError("Wrong email or password", 401);
  sendSession(res, user, 200);
}

export async function me(req, res) {
  const user = await findUserById(req.userId);
  if (!user) throw new AppError("Account no longer exists", 401);
  res.json({ user });
}

export function logout(req, res) {
  res.clearCookie(COOKIE_NAME, cookieOptions).json({ message: "Logged out" });
}
