import * as Symptom from "../models/symptomModel.js";
import { AppError } from "../utils/AppError.js";
import { parseId } from "../utils/parseId.js";

export const getActiveSymptoms = async (req, res) => res.json(await Symptom.findAll({ activeOnly: true }));

export const getAllSymptoms = async (req, res) => res.json(await Symptom.findAll({ activeOnly: false }));

export const addSymptom = async (req, res) => res.status(201).json(await Symptom.create(req.body));

export async function updateSymptom(req, res) {
  const symptom = await Symptom.setActive(parseId(req.params.id), req.body.active);
  if (!symptom) throw new AppError("Symptom not found", 404);
  res.json(symptom);
}

export async function editSymptom(req, res) {
  const symptom = await Symptom.update(parseId(req.params.id), req.body);
  if (!symptom) throw new AppError("Symptom not found", 404);
  res.json(symptom);
}

export async function deleteSymptom(req, res) {
  const result = await Symptom.remove(parseId(req.params.id));
  if (!result) throw new AppError("Symptom not found", 404);
  res.json({ message: result === "deleted" ? "Symptom deleted" : "Symptom is in use, so it was hidden instead" });
}
