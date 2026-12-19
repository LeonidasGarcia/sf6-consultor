# Retrieval (plan step 2)

Objective: exact lookups for characters and moves. Branch: `feat/retrieval`. Delivery: `ask-on-risk`. Test runner: Vitest (`npm test`).

## Specs

- S1: `findCharacter` accepts a name or nickname ("bison", "deejay", "chun li").
- S2: `findMoves` searches by input, name or nickname and returns every variant.
- S3: No match returns nothing; never guess the closest one.
- S4: Nicknames live in `data/own/`; every one points to something that exists. Start with a short list the user reviews.
- S5: The LLM translates natural language into notation; the code does not parse Spanish sentences.

## Tasks

- [x] T1 (S1-S3, S5) inline: lookups with tests. Commit 362418f.
- [x] T2 (S4) inline: initial nickname list and its checks. Commit a6f5ef8.

## Log

- L1: "Si, me parece bien. Luego te preguntare en que consiste este paso"
- Evidence: RED for both units, then 30/30 tests; lint and typecheck pass. Not pushed or merged. The nickname list awaits the user's review.
