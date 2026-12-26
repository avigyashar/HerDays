import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";
import { validateDay, validateEntries } from "../middleware/validateSymptoms.js";
import { getDay, saveDay } from "../controllers/symptomLogController.js";

const router = express.Router();
router.use(protect, authorize("user"));

router.get("/:date", validateDay, getDay);
router.put("/:date", validateDay, validateEntries, saveDay);

export default router;
