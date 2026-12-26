import { AppError } from "../utils/AppError.js";
import { isDate } from "./validate.js";

const isText = (v, max) => typeof v === "string" && v.trim() !== "" && v.trim().length <= max;
const isOptional = (v, max) => v === undefined || v === null || (typeof v === "string" && v.length <= max);

export function validateObservance(req, res, next) {
  const { title, ad_date, description } = req.body ?? {};
  if (!isText(title, 120)) throw new AppError("Enter a title (up to 120 characters)", 400);
  if (ad_date && !isDate(ad_date)) throw new AppError("Enter a valid date", 400);
  if (!isOptional(description, 1000)) throw new AppError("Description can be up to 1000 characters", 400);
  next();
}

export function validateArticle(req, res, next) {
  const { title, body, source_url } = req.body ?? {};
  if (!isText(title, 150)) throw new AppError("Enter a title (up to 150 characters)", 400);
  if (!isText(body, 10000)) throw new AppError("Enter the article text (up to 10000 characters)", 400);
  // Only web links, so a saved link can never run script.
  if (!isOptional(source_url, 500) || (source_url && !/^https?:\/\/\S+$/.test(source_url)))
    throw new AppError("The source must be a web link starting with http:// or https://", 400);
  next();
}

export function validateProfile(req, res, next) {
  const { name, email } = req.body ?? {};
  if (!isText(name, 80)) throw new AppError("Enter your name (up to 80 characters)", 400);
  if (typeof email !== "string" || email.length > 160 || !/^\S+@\S+\.\S+$/.test(email))
    throw new AppError("Enter a valid email", 400);
  next();
}

export function validatePassword(req, res, next) {
  const { currentPassword, newPassword } = req.body ?? {};
  if (typeof currentPassword !== "string" || !currentPassword) throw new AppError("Enter your current password", 400);
  if (typeof newPassword !== "string" || !/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(newPassword))
    throw new AppError("The new password needs 8+ characters with a letter and a number", 400);
  next();
}
