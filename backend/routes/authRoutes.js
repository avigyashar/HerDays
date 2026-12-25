import express from "express";
import { register, login, logout, me } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
import { validateRegister, validateLogin } from "../middleware/validate.js";
import { loginLimiter } from "../middleware/loginLimiter.js";

const router = express.Router();
router.post("/register", validateRegister, register);
router.post("/login", loginLimiter, validateLogin, login);
router.post("/logout", logout);
router.get("/me", protect, me);
export default router;
