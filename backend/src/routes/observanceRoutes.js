import { Router } from "express";
import { protect, authorize } from "../middleware/authMiddleware.js";
import { validateObservance } from "../middleware/validateContent.js";
import {
  listObservances, createObservance, updateObservance, deleteObservance, followObservance, unfollowObservance,
} from "../controllers/observanceController.js";

import { uploadObservanceImage } from "../middleware/upload.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";

const router = Router();
router.use(protect);
router.get("/", listObservances);
router.post("/", authorize("admin"), uploadObservanceImage, checkFileSignature, validateObservance, createObservance);
router.put("/:id", authorize("admin"), uploadObservanceImage, checkFileSignature, validateObservance, updateObservance);
router.delete("/:id", authorize("admin"), deleteObservance);
router.post("/:id/follow", authorize("user"), followObservance);
router.delete("/:id/follow", authorize("user"), unfollowObservance);
export default router;
