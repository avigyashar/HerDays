import { Router } from "express";
import { protect, authorize } from "../middleware/authMiddleware.js";
import { rateLimit } from "express-rate-limit";
import { validateProfile, validatePassword } from "../middleware/validateContent.js";
import { uploadAvatar } from "../middleware/upload.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";
import { getProfile, saveProfile, updateAvatar, deleteAvatar, changePassword } from "../controllers/profileController.js";

const router = Router();
// Slows down anyone guessing the current password from an open session.
const passwordLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  message: { message: "Too many attempts. Try again in 15 minutes." },
});
router.use(protect);
router.get("/", getProfile);
router.put("/", validateProfile, saveProfile);
router.put("/avatar", uploadAvatar, checkFileSignature, updateAvatar);
// Only the admin may be without a picture. Users replace theirs instead.
router.delete("/avatar", authorize("admin"), deleteAvatar);
router.put("/password", passwordLimiter, validatePassword, changePassword);
export default router;
