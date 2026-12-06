import assert from "node:assert/strict";
import test from "node:test";
import { demoMetadata, demoScales, summarize } from "./docs/engine.mjs";

test("reproduces the Python phase-one maize demo in integer cents", () => {
  const { rows, totals } = summarize({
    scale: "producer", area: demoScales.producer[0], period: "2026",
  });
  assert.deepEqual(totals, {
    revenueCents: 46250, costCents: 32025, marginCents: 14225, count: 1,
  });
  assert.equal(rows[0].phase, "current");
});

test("preserves negative margins and withholds producer household metrics", () => {
  const { totals, family } = summarize({
    scale: "producer", area: demoScales.producer[3], period: "2026",
  });
  assert.equal(totals.marginCents, -530);
  assert.equal(family, null);
  assert.equal(summarize({ scale: "producer" }).family, null);
});

test("municipal totals sum to the region and satisfy the household threshold", () => {
  const region = summarize({ period: "2026" });
  const municipalities = demoScales.municipality.map((area) =>
    summarize({ scale: "municipality", area, period: "2026" }),
  );
  for (const municipality of municipalities) {
    assert.equal(municipality.family.households, 3);
  }
  for (const key of Object.keys(region.totals)) {
    assert.equal(region.totals[key], municipalities.reduce(
      (total, municipality) => total + municipality.totals[key], 0,
    ));
  }
  assert.equal(municipalities[0].family.availableCents, 13587);
});

test("groups by period and crop and keeps demo projections synthetic", () => {
  const results = summarize();
  assert.equal(results.rows.length, 6);
  assert.equal(results.totals.count, 18);
  assert.equal(demoMetadata.kind, "demo");
  assert.equal(demoMetadata.confidence, null);
  assert.ok(summarize({ period: "2027" }).rows.every((row) => row.phase === "projected"));
  for (const kind of ["real", "estimated", "projected"]) {
    assert.deepEqual(summarize({ kind }).rows, []);
  }
});

test("validates filter combinations", () => {
  assert.throws(() => summarize({ scale: "source" }), RangeError);
  assert.throws(() => summarize({ scale: "region", area: demoScales.producer[0] }), RangeError);
  assert.throws(() => summarize({ period: "2028" }), RangeError);
  assert.throws(() => summarize({ kind: "unknown" }), RangeError);
});
