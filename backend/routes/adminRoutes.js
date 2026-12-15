import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";
import { getStats } from "../controllers/adminController.js";

const router = express.Router();
router.use(protect, authorize("admin"));
router.get("/stats", getStats);
export default router;
