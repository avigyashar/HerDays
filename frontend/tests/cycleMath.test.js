import { test } from "node:test";
import assert from "node:assert/strict";
import { dialDays, openLog, untilEstimate } from "../src/utils/cycleMath.js";

const logs = [{ start_date: "2026-01-01", end_date: "2026-01-05" }, { start_date: "2026-01-29", end_date: null }];
const prediction = { from: "2026-02-24", to: "2026-02-28" };

test("draws nothing without an estimate", () => {
  assert.equal(dialDays(logs, null, "2026-02-01"), null);
});

test("runs from the last start to the end of the estimate", () => {
  const days = dialDays(logs, prediction, "2026-02-01");
  assert.equal(days.length, 31);
  assert.equal(days.filter((d) => d.period).length, 4);
  assert.equal(days.filter((d) => d.estimated).length, 5);
});

test("extends to today when the cycle runs past the estimate", () => {
  assert.equal(dialDays(logs, prediction, "2026-03-10").at(-1).date, "2026-03-10");
});

test("treats an unfinished log as open only while it is recent", () => {
  assert.ok(openLog(logs, "2026-02-07"));
  assert.equal(openLog(logs, "2026-02-08"), undefined);
});

test("describes a day against the estimated range", () => {
  assert.equal(untilEstimate("2026-02-20", prediction), "4 to 8 days to the estimate");
  assert.equal(untilEstimate("2026-02-25", prediction), "Within the estimated dates");
  assert.equal(untilEstimate("2026-03-01", prediction), "Past the estimated dates");
});
