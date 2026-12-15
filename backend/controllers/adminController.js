import { getTotals } from "../models/statsModel.js";

export const getStats = async (req, res) => res.json(await getTotals());
