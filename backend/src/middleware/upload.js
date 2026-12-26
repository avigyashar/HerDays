import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import multer from "multer";
import { AppError } from "../utils/AppError.js";
import { UPLOAD_ROOT } from "../config/paths.js";

const IMAGE_TYPES = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp" };

function createUploader({ folder, field }) {
  const directory = path.join(UPLOAD_ROOT, folder);
  fs.mkdirSync(directory, { recursive: true });
  const upload = multer({
    storage: multer.diskStorage({
      destination: directory,
      filename: (req, file, cb) => cb(null, crypto.randomUUID() + IMAGE_TYPES[file.mimetype]),
    }),
    limits: { fileSize: 2 * 1024 * 1024, files: 1 },
    fileFilter: (req, file, cb) => {
      if (!IMAGE_TYPES[file.mimetype]) return cb(new AppError("Choose a JPG, PNG or WebP image", 400));
      cb(null, true);
    },
  });
  return upload.single(field);
}

export const uploadAvatar = createUploader({ folder: "avatars", field: "avatar" });
export const uploadObservanceImage = createUploader({ folder: "observances", field: "image" });
export const uploadArticleImage = createUploader({ folder: "articles", field: "image" });
