# Decisions

An LLM with tool calling over structured data, built in TypeScript. Not a classic RAG.

Last updated: 2026-12-19.

## Agreed

| Topic | Decision | Reason |
|-------|----------|--------|
| Purpose | Personal and learning project; the author is the main user | Learn how an LLM solves natural language questions grounded in one data source |
| Stack | TypeScript, Next.js, Vercel AI SDK, Zod | The author already masters JavaScript and TypeScript |
| Storage | JSON files in the repository, no database at first | Small, static dataset |
| Model cost | Free to start, easy to swap for a paid one | Configure the model in a single module |
| Language | Spanish only for now; English later | Do not hardcode text; answer in the language of the question |
| Provider and model | Gemini free tier, `gemini-3.5-flash-lite` by default | Same question: 3.1 s, against 3 min 34 s with `gemini-3.8-flash` (one sample each) |
| Observability and evaluations | Langfuse Cloud, Hobby plan | See what the model did and measure whether changes improve it |

## Proposed, not yet confirmed

| Topic | Proposal |
|-------|----------|
| Architecture | Exact lookups and filters through tools; documents only for mechanics; punish logic in code, not computed by the model |
| Mechanics content | Pass it directly as context; add retrieval only if it grows |
| Own data | An overlay on top of the upstream JSON, including a Spanish slang and alias glossary |

## Grounding rules (proposed)

The model already knows the game from training, so "answer only from our data" has to be enforced and measured:

- Answer only with what the tools return.
- Say "no data" when there is none.
- Show the value, its source and its date.
- Keep an evaluation set of questions with known answers; run it after changing model or prompt.

## Open items

- Check the actual free tier quotas in Google AI Studio. Third-party figures contradict each other, and one question can cost two or more requests.
- On the Gemini free tier, Google may use submitted content to improve its products.
