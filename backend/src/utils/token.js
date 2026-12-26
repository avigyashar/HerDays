import jwt from "jsonwebtoken";

export const COOKIE_NAME = "herdays_token";
export const cookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
};

export const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1d" });

export const verifyToken = (token) => jwt.verify(token, process.env.JWT_SECRET);
