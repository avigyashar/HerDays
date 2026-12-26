import { daysBetween } from "./dates.js";
import { cycleLengths } from "./prediction.js";

const SHORTEST = 21;
const LONGEST = 35;
const LATE_AFTER = 7;

export function cycleAlerts(starts, prediction, today) {
  const alerts = [];
  const last = cycleLengths(starts).at(-1);

  if (last < SHORTEST) alerts.push(`Your last cycle was ${last} days, which is shorter than usual.`);
  if (last > LONGEST) alerts.push(`Your last cycle was ${last} days, which is longer than usual.`);
  if (prediction && daysBetween(prediction.to, today) > LATE_AFTER) {
    alerts.push("No period has been logged for more than a week after the estimated dates.");
  }
  return alerts;
}
