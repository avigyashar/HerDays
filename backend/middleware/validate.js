import { AppError } from "../utils/AppError.js";

const isEmail = (v) => typeof v === "string" && /^\S+@\S+\.\S+$/.test(v);

export function validateRegister(req, res, next) {
  const { name, email, password, acceptedTerms } = req.body ?? {};
  if (typeof name !== "string" || !name.trim() || name.length > 80)
    throw new AppError("Enter your name (up to 80 characters)", 400);
  if (!isEmail(email)) throw new AppError("Enter a valid email", 400);
  if (typeof password !== "string" || password.length < 8)
    throw new AppError("Password needs at least 8 characters", 400);
  if (acceptedTerms !== true) throw new AppError("Accept the terms to continue", 400);
  next();
}

export function validateLogin(req, res, next) {
  const { email, password } = req.body ?? {};
  if (!isEmail(email) || typeof password !== "string" || !password)
    throw new AppError("Enter your email and password", 400);
  next();
}
