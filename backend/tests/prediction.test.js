import { test } from "node:test";
import assert from "node:assert/strict";
import { predictNextPeriod } from "../src/utils/prediction.js";
import { cycleAlerts } from "../src/utils/alerts.js";

const steady = ["2026-01-01", "2026-01-29", "2026-02-28", "2026-04-01"];

test("no estimate with fewer than two logs", () => {
  assert.equal(predictNextPeriod([]), null);
  assert.equal(predictNextPeriod(["2026-01-01"]), null);
});

test("fewer than three cycles gives a wide, low confidence range", () => {
  assert.deepEqual(predictNextPeriod(["2026-01-01", "2026-01-29"]), {
    from: "2026-02-22", to: "2026-03-02", confidence: "Low", cyclesUsed: 1,
  });
});

test("steady cycles give a narrow, high confidence range", () => {
  assert.deepEqual(predictNextPeriod(steady), {
    from: "2026-04-30", to: "2026-05-04", confidence: "High", cyclesUsed: 3,
  });
});

test("irregular cycles give low confidence", () => {
  const result = predictNextPeriod(["2026-01-01", "2026-01-21", "2026-03-07", "2026-03-30"]);
  assert.equal(result.confidence, "Low");
});

test("flags short and long cycles but not the limits", () => {
  const count = (end) => cycleAlerts(["2026-01-01", end], null, end).length;
  assert.equal(count("2026-01-21"), 1);
  assert.equal(count("2026-01-22"), 0);
  assert.equal(count("2026-02-05"), 0);
  assert.equal(count("2026-02-06"), 1);
});

test("flags lateness only after more than seven days", () => {
  const prediction = predictNextPeriod(steady);
  assert.deepEqual(cycleAlerts(steady, prediction, "2026-05-11"), []);
  assert.equal(cycleAlerts(steady, prediction, "2026-05-12").length, 1);
});
