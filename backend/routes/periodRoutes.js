import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";
import express from "express";
import { validatePeriod } from "../middleware/validate.js";
import {
  getPeriods,
  addPeriod,
  updatePeriod,
  deletePeriod
} from "../controllers/periodController.js";

const router = express.Router();
router.use(protect, authorize("user"));

router.get("/", getPeriods);
router.post("/", validatePeriod, addPeriod);
router.put("/:id", validatePeriod, updatePeriod);
router.delete("/:id", deletePeriod);

export default router;
