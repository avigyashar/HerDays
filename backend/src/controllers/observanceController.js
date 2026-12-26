import * as Observance from "../models/observanceModel.js";
import { AppError } from "../utils/AppError.js";
import { removeUpload } from "../utils/files.js";
import { parseId } from "../utils/parseId.js";

const notFound = () => new AppError("Observance not found", 404);

export const listObservances = async (req, res) => res.json(await Observance.findAll(req.user.id));

const imagePath = (req) => (req.file ? `observances/${req.file.filename}` : null);

export const createObservance = async (req, res) => res.status(201).json(await Observance.create(req.body, imagePath(req)));

export async function updateObservance(req, res) {
  const id = parseId(req.params.id);
  const old = await Observance.findById(id);
  if (!old) throw notFound();
  const observance = await Observance.update(id, req.body, imagePath(req));
  if (req.file) await removeUpload(old.image_path);
  res.json(observance);
}

export async function deleteObservance(req, res) {
  const id = parseId(req.params.id);
  const old = await Observance.findById(id);
  if (!old) throw notFound();
  await Observance.remove(id);
  await removeUpload(old.image_path);
  res.json({ message: "Observance deleted" });
}

export async function followObservance(req, res) {
  const id = parseId(req.params.id);
  if (!(await Observance.findById(id))) throw notFound();
  await Observance.follow(req.user.id, id);
  res.status(201).json({ message: "Following" });
}

export async function unfollowObservance(req, res) {
  if (!(await Observance.unfollow(req.user.id, parseId(req.params.id))))
    throw new AppError("You do not follow this observance", 404);
  res.json({ message: "No longer following" });
}
