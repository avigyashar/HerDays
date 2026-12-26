import bcrypt from "bcryptjs";
import { findPasswordHash, setAvatar, setPassword, updateProfile } from "../models/userModel.js";
import { AppError } from "../utils/AppError.js";
import { removeUpload } from "../utils/files.js";

export const getProfile = (req, res) => res.json({ user: req.user });

export async function saveProfile(req, res) {
  const user = await updateProfile(req.user.id, req.body.name.trim(), req.body.email.toLowerCase());
  res.json({ user });
}

export async function updateAvatar(req, res) {
  if (!req.file) throw new AppError("Choose an image to upload", 400);
  const user = await setAvatar(req.user.id, `avatars/${req.file.filename}`);
  await removeUpload(req.user.avatar_path);
  res.json({ message: "Profile picture updated", user });
}

export async function deleteAvatar(req, res) {
  const user = await setAvatar(req.user.id, null);
  await removeUpload(req.user.avatar_path);
  res.json({ message: "Profile picture removed", user });
}

export async function changePassword(req, res) {
  const { currentPassword, newPassword } = req.body;
  if (!(await bcrypt.compare(currentPassword, await findPasswordHash(req.user.id))))
    throw new AppError("Your current password is wrong", 400);
  await setPassword(req.user.id, await bcrypt.hash(newPassword, 10));
  res.json({ message: "Password changed" });
}
