# Evaluations (plan step 6)

Objective: "A command reports how many answers are correct." Branch: `feat/evals`. Delivery: `ask-on-risk`. Test runner: Vitest (`npm test`).

## Specs

- S1: `npm run evals` sends each case to the real model and reports correct answers and failures.
- S2: Score with code: correct tool, correct arguments, correct number in the answer; a provider error is not a wrong answer.
- S3: With Langfuse keys, cases are synced to a dataset and run as an experiment.

## Tasks

- [x] T1 (S2) inline: scoring with tests and richer cases
- [x] T2 (S1, S3) inline: runner and Langfuse experiment

## Log

- L1: "Si, vamos con ello"
- Evidence: scoring RED then green, 61/61 tests. First full run on gemini-3.5-flash-lite: 10/11, 0 provider errors. bison-throw answered correctly through search_moves while the case requires get_move.
- 2026-12-21: user accepted that bison-throw may use get_move or search_moves ("Si, acepto tu recomendacion").
