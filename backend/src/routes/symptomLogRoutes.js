import express from "express";
import { protect, authorize } from "../middleware/authMiddleware.js";
import { validateDay, validateEntries } from "../middleware/validateSymptoms.js";
import { getDay, saveDay, getHistory, deleteDay } from "../controllers/symptomLogController.js";

const router = express.Router();
router.use(protect, authorize("user"));

router.get("/", getHistory);
router.get("/:date", validateDay, getDay);
router.put("/:date", validateDay, validateEntries, saveDay);

router.delete("/:date", validateDay, deleteDay);

export default router;
