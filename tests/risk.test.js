import test from "node:test";
import assert from "node:assert/strict";

import { isRisky, guidanceFor } from "../src/lib/risk.js";

test("all four urgent symptoms trigger the risk card", () => {
  for (const symptom of [
    "chest discomfort",
    "fainting",
    "heavy bleeding",
    "difficulty breathing",
  ]) {
    assert.equal(isRisky({ symptom, severity: "moderate" }), true, symptom);
  }
});

test("severe severity triggers the risk card for any symptom", () => {
  assert.equal(isRisky({ symptom: "fatigue", severity: "severe" }), true);
});

test("mild everyday symptoms do not trigger the risk card", () => {
  assert.equal(isRisky({ symptom: "fatigue", severity: "mild" }), false);
  assert.equal(isRisky({ symptom: "abdominal discomfort", severity: "moderate" }), false);
  assert.equal(isRisky(null), false);
});

test("each urgent symptom gets explicit emergency guidance", () => {
  for (const symptom of [
    "chest discomfort",
    "fainting",
    "heavy bleeding",
    "difficulty breathing",
  ]) {
    const text = guidanceFor({ symptom });
    assert.match(text, /emergency|urgent|immediately/i, symptom);
  }
});

test("unknown symptoms fall back to clinician guidance", () => {
  assert.match(guidanceFor({ symptom: "fatigue" }), /doctor|clinician/i);
  assert.match(guidanceFor(null), /doctor|clinician/i);
});
