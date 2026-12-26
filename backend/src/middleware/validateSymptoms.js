import { AppError } from "../utils/AppError.js";
import { isDate } from "./validate.js";
import { todayInNepal } from "../utils/dates.js";

const isName = (v) => typeof v === "string" && v.trim() !== "" && v.trim().length <= 60;
const isEntry = (e) => Number.isInteger(e?.symptom_id) && [1, 2, 3].includes(e.severity);

export function validateSymptom(req, res, next) {
  const { name_en, name_ne, category } = req.body ?? {};
  if (!isName(name_en) || !isName(name_ne)) throw new AppError("Enter both names (up to 60 characters)", 400);
  if (!["symptom", "mood"].includes(category)) throw new AppError("Choose symptom or mood", 400);
  next();
}

export function validateActive(req, res, next) {
  if (typeof req.body?.active !== "boolean") throw new AppError("Active must be true or false", 400);
  next();
}

export function validateDay(req, res, next) {
  if (!isDate(req.params.date)) throw new AppError("Enter a valid date", 400);
  next();
}

export function validateEntries(req, res, next) {
  if (req.params.date > todayInNepal()) throw new AppError("You cannot log a future date", 400);
  const entries = req.body?.entries;
  if (!Array.isArray(entries) || entries.length > 50 || !entries.every(isEntry))
    throw new AppError("Choose symptoms with a severity from 1 to 3", 400);
  next();
}
