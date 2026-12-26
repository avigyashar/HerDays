import { AppError } from "../utils/AppError.js";
import { todayInNepal } from "../utils/dates.js";

const isEmail = (v) => typeof v === "string" && /^\S+@\S+\.\S+$/.test(v);

export function validateRegister(req, res, next) {
  const { name, email, password, acceptedTerms } = req.body ?? {};
  if (typeof name !== "string" || !name.trim() || name.length > 80)
    throw new AppError("Enter your name (up to 80 characters)", 400);
  if (!isEmail(email)) throw new AppError("Enter a valid email", 400);
  if (typeof password !== "string" || !/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(password))
    throw new AppError("Password needs 8+ characters with a letter and a number", 400);
  if (String(acceptedTerms) !== "true") throw new AppError("Accept the terms to continue", 400);
  next();
}

export function validateLogin(req, res, next) {
  const { email, password } = req.body ?? {};
  if (!isEmail(email) || typeof password !== "string" || !password)
    throw new AppError("Enter your email and password", 400);
  next();
}

// Date accepts "2026-02-30" and rolls it into March, so compare the result with the input.
export const isDate = (v) => {
  if (typeof v !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const date = new Date(v);
  return !isNaN(date) && date.toISOString().startsWith(v);
};

export function validatePeriod(req, res, next) {
  const { start_date, end_date, flow, symptoms, notes } = req.body ?? {};
  if (!isDate(start_date)) throw new AppError("Enter a valid start date", 400);
  if (start_date > todayInNepal()) throw new AppError("Start date cannot be in the future", 400);
  if (end_date && !isDate(end_date)) throw new AppError("Enter a valid end date", 400);
  if (end_date && end_date < start_date) throw new AppError("End date cannot be before the start date", 400);
  if (flow && !["light", "medium", "heavy"].includes(flow)) throw new AppError("Flow must be light, medium or heavy", 400);
  if (symptoms && (typeof symptoms !== "string" || symptoms.length > 200)) throw new AppError("Symptoms can be up to 200 characters", 400);
  if (notes && (typeof notes !== "string" || notes.length > 500)) throw new AppError("Notes can be up to 500 characters", 400);
  next();
}
