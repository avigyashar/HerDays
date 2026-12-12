import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";
import express from "express";
import {
  getPeriods,
  addPeriod,
  updatePeriod,
  deletePeriod
} from "../controllers/periodController.js";

const router = express.Router();
router.use(protect, authorize("user"));

router.get("/", getPeriods);
router.post("/", addPeriod);
router.put("/:id", updatePeriod);
router.delete("/:id", deletePeriod);

export default router;
