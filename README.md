# Period — longitudinal AI companion (prototype)

[![Period prototype showing an insight with its source timeline](docs/period-ai-demo.png)](https://period-ai.vercel.app)

**[Open the Vercel demo](https://period-ai.vercel.app)** · Mock data only; nothing is uploaded or saved.

A small front-end prototype exploring one question: what should an AI health
companion remember, and what should it refuse to decide?

The flow is **structured extraction → user confirmation → timeline provenance →
pattern insight → safety card**. The model is never the authority: extraction and
safety are deterministic rules, and a memory only becomes persistent after the user
confirms it.

This is a **portfolio prototype**, not a product and not a medical device.

## Who it is for

Design and engineering reviewers who want to see how a consumer health surface can
expose provenance and keep a human confirmation step, without pretending a language
model is a clinician.

## Run in 30 seconds

Requires Node.js 20+.

```bash
npm install
npm run dev       # local dev server
npm test          # 12 unit tests, no browser needed
npm run build     # production build (Vercel-compatible)
```

Open the printed local URL. Try `I have chest pain`, `severe cramps over the past few
days`, or `最近很累`.

## What is implemented

- `src/lib/extract.js` — deterministic EN/ZH keyword extraction for symptom, duration
  and severity.
- `src/lib/risk.js` — four urgent symptoms (chest discomfort, fainting, heavy bleeding,
  difficulty breathing) plus any `severe` report trigger an explicit seek-care card.
- `src/app.js` — confirm/dismiss memory flow, pattern detection, provenance timeline,
  and insight cards.
- `src/data/mock.js` — all demo records. No network calls.

## Data and privacy

Every record is mock data. The prototype keeps state in memory only: nothing is
uploaded, stored or persisted, and a page refresh resets the demo. There is no
account system, analytics or third-party tracker.

## Medical safety boundary

Period does not diagnose, triage or prescribe. The safety card is a fixed rule that
says "contact a clinician or emergency service"; it is not a risk score. A real
product would need clinical review, localised emergency numbers, and a regulated
privacy/compliance assessment before any use with real health data.

## Known limits

- Extraction is keyword-based; paraphrases and negation ("no chest pain") are not
  handled. That is why confirmation is mandatory before memory is stored.
- The insight/pattern copy is illustrative and computed from four mock records.
- No LLM mode, no backend, no authentication.
- English and Chinese keywords only.

## Product notes

- `docs/product-north-star.md` — north-star hypotheses, measured proxies, guardrails, validation plan.
- `docs/retrospective.md` — six-part decision retrospective.

## License

MIT — see [LICENSE](LICENSE).
