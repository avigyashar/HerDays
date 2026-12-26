import * as Article from "../models/articleModel.js";
import { AppError } from "../utils/AppError.js";
import { removeUpload } from "../utils/files.js";
import { parseId } from "../utils/parseId.js";

export const listArticles = async (req, res) => res.json(await Article.findAll());

const imagePath = (req) => (req.file ? `articles/${req.file.filename}` : null);

export const createArticle = async (req, res) => res.status(201).json(await Article.create(req.body, imagePath(req)));

export async function updateArticle(req, res) {
  const id = parseId(req.params.id);
  const old = await Article.findById(id);
  if (!old) throw new AppError("Article not found", 404);
  const article = await Article.update(id, req.body, imagePath(req));
  if (req.file) await removeUpload(old.image_path);
  res.json(article);
}

export async function deleteArticle(req, res) {
  const id = parseId(req.params.id);
  const old = await Article.findById(id);
  if (!old) throw new AppError("Article not found", 404);
  await Article.remove(id);
  await removeUpload(old.image_path);
  res.json({ message: "Article deleted" });
}

