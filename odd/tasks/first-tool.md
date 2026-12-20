# First tool and minimal chat (plan step 3)

Objective: answer a question about one move with its source. Branch: `feat/first-tool`. Delivery: `ask-on-risk`. Test runner: Vitest (`npm test`).

## Specs

- S1: "A question about one move is answered with its source; the tool calls are logged" (docs/plan.md).
- S2: Answer only from tool results; say "no data" otherwise; never guess a move.
- S3: Model configured in one module, free and swappable.
- S4: Langfuse tracing when its keys are present; the app works without them.
- S5: A small evaluation case set kept in the repository.

## Tasks

- [x] T1 (S1, S2) inline: `get_move` tool with tests
- [x] T2 (S1-S3) inline: model, prompt, chat route and page
- [x] T3 (S4, S5) inline: tracing and evaluation cases

## Log

- L1: "Vale, todo listo para el paso 3? Primero comittea y fusionalo a main y vas con eso"
- Evidence: RED for the tool and the loop, then 35/35 tests (loop with a mock model); lint, types and build pass. Smoke test with an invalid key reached the provider. Not yet run against a real model or Langfuse. Commits: 705c164 f2bc570 c2eec16 0e7fc7c 
- 2026-12-19: first real run by the user (Gemini): called get_move(Juri, 2HP), answered -11 for both variants with source and date, matching the data. The request took 2.3 min; cause unknown.
- 2026-12-20: Langfuse traces confirmed by the user. Same question on gemini-3.5-flash-lite took 3.13 s (3 min 34 s on 3.8-flash, one sample each), correct answer. User: "Sí, déjalo por defecto".
