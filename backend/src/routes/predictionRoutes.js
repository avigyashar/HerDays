import express from "express";
import { protect, authorize } from "../middleware/authMiddleware.js";
import { getPrediction } from "../controllers/predictionController.js";

const router = express.Router();
router.use(protect, authorize("user"));

router.get("/", getPrediction);

export default router;
