import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { getActiveSymptoms } from "../controllers/symptomController.js";

const router = express.Router();

router.get("/", protect, getActiveSymptoms);

export default router;
