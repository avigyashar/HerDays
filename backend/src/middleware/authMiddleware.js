import { COOKIE_NAME, verifyToken } from "../utils/token.js";
import { AppError } from "../utils/AppError.js";
import { findUserById } from "../models/userModel.js";

export async function protect(req, res, next) {
  const token = req.cookies?.[COOKIE_NAME];
  if (!token) throw new AppError("Not logged in", 401);

  let decoded;
  try {
    decoded = verifyToken(token);
  } catch {
    throw new AppError("Invalid or expired token", 401);
  }

  // The role is read from the database, not from the client.
  const user = await findUserById(decoded.id);
  if (!user) throw new AppError("Account no longer exists", 401);
  // Users without a picture can only sign in, out, and add one.
  if (user.role === "user" && !user.avatar_path && !["/api/auth", "/api/profile"].includes(req.baseUrl))
    throw new AppError("Add a profile picture to continue", 403);
  req.user = user;
  req.userId = user.id;
  next();
}

export const authorize = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user?.role)) throw new AppError("You do not have access", 403);
  next();
};
