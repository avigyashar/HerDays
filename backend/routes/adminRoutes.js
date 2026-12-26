import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";
import { getStats } from "../controllers/adminController.js";

import { validateSymptom, validateActive } from "../middleware/validateSymptoms.js";
import { getAllSymptoms, addSymptom, updateSymptom } from "../controllers/symptomController.js";

const router = express.Router();
router.use(protect, authorize("admin"));
router.get("/stats", getStats);
router.get("/symptoms", getAllSymptoms);
router.post("/symptoms", validateSymptom, addSymptom);
router.patch("/symptoms/:id", validateActive, updateSymptom);
export default router;
