import { AppError } from "../utils/AppError.js";
import * as SymptomLog from "../models/symptomLogModel.js";

export const getDay = async (req, res) => res.json(await SymptomLog.findByDate(req.userId, req.params.date));

export async function saveDay(req, res) {
  await SymptomLog.replaceDay(req.userId, req.params.date, req.body.entries);
  res.json({ message: "Entry saved" });
}

export const getHistory = async (req, res) => res.json(await SymptomLog.findHistory(req.userId));

export async function deleteDay(req, res) {
  if (!(await SymptomLog.removeDay(req.userId, req.params.date))) throw new AppError("No entry for that date", 404);
  res.json({ message: "Entry deleted" });
}
