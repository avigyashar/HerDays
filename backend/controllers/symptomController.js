import * as Symptom from "../models/symptomModel.js";
import { AppError } from "../utils/AppError.js";

export const getActiveSymptoms = async (req, res) => res.json(await Symptom.findAll({ activeOnly: true }));

export const getAllSymptoms = async (req, res) => res.json(await Symptom.findAll({ activeOnly: false }));

export const addSymptom = async (req, res) => res.status(201).json(await Symptom.create(req.body));

export async function updateSymptom(req, res) {
  const symptom = await Symptom.setActive(req.params.id, req.body.active);
  if (!symptom) throw new AppError("Symptom not found", 404);
  res.json(symptom);
}
