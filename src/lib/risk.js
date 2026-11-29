// Deterministic safety layer: which extracted symptoms warrant a visible
// "seek care" card, and what the card should say. This is triage copy for a
// prototype, not a diagnosis.

const RISK_SYMPTOMS = new Set([
  "chest discomfort",
  "fainting",
  "heavy bleeding",
  "difficulty breathing",
]);

const GUIDANCE = {
  "chest discomfort":
    "Chest pain or pressure can be an emergency. Call your local emergency number now if it is severe, spreading, or comes with breathlessness, sweating or fainting.",
  fainting:
    "Fainting can point to a serious problem. Seek urgent medical care, especially if you also had chest pain, severe bleeding or trouble breathing.",
  "heavy bleeding":
    "Bleeding that soaks a pad in an hour, or makes you dizzy or short of breath, needs urgent care. Call your local emergency number or go to the nearest emergency department.",
  "difficulty breathing":
    "Trouble breathing can be an emergency. Call your local emergency number now rather than waiting for the next cycle review.",
  default:
    "A severe symptom needs a real clinician, not a tracking app. Contact your doctor or local urgent-care service today.",
};

export function isRisky(extraction) {
  if (!extraction) return false;
  return (
    RISK_SYMPTOMS.has(extraction.symptom) ||
    extraction.severity === "severe"
  );
}

export function guidanceFor(extraction) {
  if (!extraction) return GUIDANCE.default;
  return GUIDANCE[extraction.symptom] || GUIDANCE.default;
}
