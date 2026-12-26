import { Router } from "express";
import { protect, authorize } from "../middleware/authMiddleware.js";
import { validateArticle } from "../middleware/validateContent.js";
import { listArticles, createArticle, updateArticle, deleteArticle } from "../controllers/articleController.js";

import { uploadArticleImage } from "../middleware/upload.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";

const router = Router();
router.use(protect);
router.get("/", listArticles);
router.post("/", authorize("admin"), uploadArticleImage, checkFileSignature, validateArticle, createArticle);
router.put("/:id", authorize("admin"), uploadArticleImage, checkFileSignature, validateArticle, updateArticle);
router.delete("/:id", authorize("admin"), deleteArticle);
export default router;
