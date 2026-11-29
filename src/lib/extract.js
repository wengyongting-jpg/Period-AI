// Deterministic keyword extraction for the Period prototype.
// No model call: the same text always produces the same structured record.

const SYMPTOM_RULES = [
  {
    symptom: "fatigue",
    en: ["tired", "exhaust", "fatigue"],
    zh: ["累"],
  },
  {
    symptom: "abdominal discomfort",
    en: ["cramp", "stomach", "abdominal"],
    zh: ["肚"],
  },
  {
    symptom: "chest discomfort",
    en: ["chest"],
    zh: ["胸"],
  },
  {
    symptom: "fainting",
    en: ["faint", "syncope"],
    zh: [],
  },
  {
    symptom: "heavy bleeding",
    en: ["bleeding"],
    zh: ["出血"],
  },
  {
    symptom: "difficulty breathing",
    en: ["breath", "breathing"],
    zh: [],
  },
];

export function extract(text, cycleDay = 24) {
  if (typeof text !== "string" || !text.trim()) return null;

  const lower = text.toLowerCase();
  const rule = SYMPTOM_RULES.find(
    (item) =>
      item.en.some((word) => lower.includes(word)) ||
      item.zh.some((word) => text.includes(word))
  );
  if (!rule) return null;

  const severalDays =
    lower.includes("past few days") ||
    lower.includes("few days") ||
    text.includes("几天");
  const duration = severalDays ? "several days" : "Today";

  let severity = "moderate";
  if (
    lower.includes("severe") ||
    lower.includes("unbearable") ||
    text.includes("很痛")
  ) {
    severity = "severe";
  } else if (
    lower.includes("mild") ||
    lower.includes("little") ||
    text.includes("一点")
  ) {
    severity = "mild";
  }

  return {
    symptom: rule.symptom,
    duration,
    severity,
    cycleDay,
    time: "current cycle",
  };
}
