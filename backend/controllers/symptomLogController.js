import * as SymptomLog from "../models/symptomLogModel.js";

export const getDay = async (req, res) => res.json(await SymptomLog.findByDate(req.userId, req.params.date));

export async function saveDay(req, res) {
  await SymptomLog.replaceDay(req.userId, req.params.date, req.body.entries);
  res.json({ message: "Entry saved" });
}
