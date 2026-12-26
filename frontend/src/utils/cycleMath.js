import { addDays, daysBetween } from "./dates.js";

// A log with no end date counts as still open only while it is this recent.
const OPEN_DAYS = 10;

export const openLog = (logs, today) =>
  logs.find((l) => !l.end_date && l.start_date <= today && daysBetween(l.start_date, today) < OPEN_DAYS);

// One entry per day from the last period start. Returns null when there is no estimate to draw.
export function dialDays(logs, prediction, today) {
  const lastStart = logs.map((l) => l.start_date).filter((d) => d <= today).sort().at(-1);
  if (!prediction || !lastStart) return null;

  const open = openLog(logs, today);
  const logged = (date) =>
    logs.some((l) => date >= l.start_date && date <= (l.end_date || (l === open ? today : l.start_date)));
  const length = Math.max(daysBetween(lastStart, prediction.to), daysBetween(lastStart, today)) + 1;

  return Array.from({ length }, (_, i) => {
    const date = addDays(lastStart, i);
    return { date, period: logged(date), estimated: date >= prediction.from && date <= prediction.to, today: date === today };
  });
}

export function untilEstimate(date, { from, to }) {
  if (date > to) return "Past the estimated dates";
  if (date >= from) return "Within the estimated dates";
  return `${daysBetween(date, from)} to ${daysBetween(date, to)} days to the estimate`;
}
