import { test } from "node:test";
import assert from "node:assert/strict";
import { formatBs, formatBsRange, toBs } from "../src/components/bsDate.js";

// AD and BS pairs checked against published Nepali calendars, not against the library.
const knownPairs = [
  ["2023-04-14", "1 Baisakh 2080"],
  ["2024-04-13", "1 Baisakh 2081"],
  ["2025-04-14", "1 Baisakh 2082"],
  ["2026-04-14", "1 Baisakh 2083"],
  ["2026-10-06", "20 Ashwin 2083"],
  ["2026-10-11", "25 Ashwin 2083"],
  ["2026-10-21", "4 Kartik 2083"],
];

test("converts known date pairs", () => {
  for (const [ad, bs] of knownPairs) assert.equal(formatBs(ad), bs, ad);
});

test("returns nothing for empty, half-typed and unsupported dates", () => {
  for (const value of ["", "0002-01-01", "1900-01-01", "2200-01-01"]) {
    assert.equal(toBs(value), null, value);
    assert.equal(formatBs(value), "");
  }
});

test("names both BS months covered by an AD month", () => {
  assert.equal(formatBsRange("2026-10-01", "2026-10-31"), "Ashwin to Kartik 2083");
  assert.equal(formatBsRange("2026-04-01", "2026-04-30"), "Chaitra 2082 to Baisakh 2083");
});
