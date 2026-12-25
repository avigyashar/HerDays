import { addDays, daysBetween } from "./dates.js";

const RECENT = 6;

// Start dates must be in ascending order.
export const cycleLengths = (starts) => starts.slice(1).map((date, i) => daysBetween(starts[i], date));

export function predictNextPeriod(starts) {
  const lengths = cycleLengths(starts).slice(-RECENT);
  if (lengths.length === 0) return null;

  // Newer cycles count more: weights are 1, 2, 3 and so on.
  const total = (lengths.length * (lengths.length + 1)) / 2;
  const weighted = (values) => values.reduce((sum, value, i) => sum + value * (i + 1), 0) / total;
  const average = weighted(lengths);
  const spread = Math.sqrt(weighted(lengths.map((length) => (length - average) ** 2)));

  const fewCycles = lengths.length < 3;
  const margin = Math.max(fewCycles ? 4 : 2, Math.round(spread));
  let confidence = "Low";
  if (!fewCycles && spread <= 5) confidence = spread <= 2 ? "High" : "Medium";

  const middle = addDays(starts.at(-1), Math.round(average));
  return { from: addDays(middle, -margin), to: addDays(middle, margin), confidence, cyclesUsed: lengths.length };
}
