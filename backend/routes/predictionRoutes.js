import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";
import { getPrediction } from "../controllers/predictionController.js";

const router = express.Router();
router.use(protect, authorize("user"));

router.get("/", getPrediction);

export default router;
