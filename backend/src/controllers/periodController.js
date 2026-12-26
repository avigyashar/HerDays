import * as Period from "../models/periodModel.js";
import { AppError } from "../utils/AppError.js";

export const getPeriods = async (req, res) => res.json(await Period.findByUser(req.userId));

export const addPeriod = async (req, res) =>
  res.status(201).json(await Period.create(req.userId, req.body));

export const updatePeriod = async (req, res) => {
  const log = await Period.update(req.params.id, req.userId, req.body);
  if (!log) throw new AppError("Period log not found", 404);
  res.json(log);
};

export const deletePeriod = async (req, res) => {
  if (!(await Period.remove(req.params.id, req.userId))) throw new AppError("Period log not found", 404);
  res.json({ message: "Period log deleted" });
};
