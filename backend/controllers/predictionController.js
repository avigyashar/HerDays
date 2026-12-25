import { findByUser } from "../models/periodModel.js";
import { predictNextPeriod } from "../utils/prediction.js";
import { cycleAlerts } from "../utils/alerts.js";
import { todayInNepal } from "../utils/dates.js";

export async function getPrediction(req, res) {
  const logs = await findByUser(req.userId);
  const starts = logs.map((log) => log.start_date).reverse();
  const prediction = predictNextPeriod(starts);
  res.json({ prediction, alerts: cycleAlerts(starts, prediction, todayInNepal()) });
}
