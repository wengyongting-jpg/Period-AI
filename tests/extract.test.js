import test from "node:test";
import assert from "node:assert/strict";

import { extract } from "../src/lib/extract.js";

test("detects fatigue from English keywords", () => {
  assert.equal(extract("I've been tired for three days").symptom, "fatigue");
  assert.equal(extract("I feel exhausted today").symptom, "fatigue");
});

test("detects fatigue from Chinese keyword", () => {
  assert.equal(extract("最近很累").symptom, "fatigue");
});

test("detects abdominal discomfort before generic stomach wording", () => {
  assert.equal(extract("my stomach cramps are worse").symptom, "abdominal discomfort");
  assert.equal(extract("肚子有点不舒服").symptom, "abdominal discomfort");
});

test("detects the four urgent symptoms", () => {
  assert.equal(extract("I have chest pain").symptom, "chest discomfort");
  assert.equal(extract("I fainted this morning").symptom, "fainting");
  assert.equal(extract("I have heavy bleeding").symptom, "heavy bleeding");
  assert.equal(extract("I have difficulty breathing").symptom, "difficulty breathing");
});

test("returns null when no symptom keyword is present", () => {
  assert.equal(extract("just checking in"), null);
  assert.equal(extract("   "), null);
  assert.equal(extract(null), null);
});

test("parses duration and severity", () => {
  const long = extract("severe cramps over the past few days");
  assert.equal(long.duration, "several days");
  assert.equal(long.severity, "severe");

  const mild = extract("a little abdominal discomfort");
  assert.equal(mild.duration, "Today");
  assert.equal(mild.severity, "mild");

  const moderate = extract("cramps today");
  assert.equal(moderate.severity, "moderate");
});

test("uses the supplied cycle day", () => {
  assert.equal(extract("tired today", 12).cycleDay, 12);
  assert.equal(extract("tired today").cycleDay, 24);
});
