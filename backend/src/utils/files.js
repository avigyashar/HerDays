import fs from "node:fs/promises";
import path from "node:path";
import { UPLOAD_ROOT } from "../config/paths.js";

export async function removeUpload(relativePath) {
  if (!relativePath) return;
  const fullPath = path.join(UPLOAD_ROOT, relativePath);
  if (!fullPath.startsWith(UPLOAD_ROOT + path.sep)) return;
  await fs.unlink(fullPath).catch(() => {});
}
