import express from "express";
import { protect, authorize } from "../middleware/authMiddleware.js";
import { getStats, getUsers } from "../controllers/adminController.js";

import { validateSymptom, validateActive } from "../middleware/validateSymptoms.js";
import { getAllSymptoms, addSymptom, updateSymptom, editSymptom, deleteSymptom } from "../controllers/symptomController.js";

const router = express.Router();
router.use(protect, authorize("admin"));
router.get("/stats", getStats);
router.get("/users", getUsers);
router.get("/symptoms", getAllSymptoms);
router.post("/symptoms", validateSymptom, addSymptom);
router.put("/symptoms/:id", validateSymptom, editSymptom);
router.delete("/symptoms/:id", deleteSymptom);
router.patch("/symptoms/:id", validateActive, updateSymptom);
export default router;
