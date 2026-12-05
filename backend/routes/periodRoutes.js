import express from "express";
import {
  getPeriods,
  addPeriod,
  updatePeriod,
  deletePeriod
} from "../controllers/periodController.js";

const router = express.Router();

router.get("/", getPeriods);
router.post("/", addPeriod);
router.put("/:id", updatePeriod);
router.delete("/:id", deletePeriod);

export default router;
