import { findUserById } from "../models/userModel.js";
import { AppError } from "../utils/AppError.js";

// Use after protect. The role is read from the database, not from the client.
export const authorize = (...roles) => async (req, res, next) => {
  const user = await findUserById(req.userId);
  if (!user) throw new AppError("Account no longer exists", 401);
  if (!roles.includes(user.role)) throw new AppError("You do not have access", 403);
  next();
};
