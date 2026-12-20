# Remaining tools (plan step 4)

Objective: filter, character and punish questions work. Branch: `feat/more-tools`. Delivery: `ask-on-risk`. Test runner: Vitest (`npm test`).

## Specs

- S1: `search_moves` filters one character's moves by startup, advantage or category; a null value never matches.
- S2: `get_character` returns health and movement data.
- S3: `find_punishes`: "Candidates by frames only; range and spacing are not considered" (docs/plan.md), computed by code.
- S4: Every result carries its source and date; missing data is reported, not guessed.

## Tasks

- [x] T1 (S1, S2, S4) inline: search and character tools
- [x] T2 (S3, S4) inline: punish logic and tool
- [x] T3 inline: register the tools, prompt, chat and evaluation cases

## Log

- L1: "Primero comittea al main y luego comienzas"
- Evidence: RED (missing modules), then green. A test assumption was wrong (Ryu 5LP is -1, not safe) and led to a separate "nothing_fast_enough" verdict. Tool commits 5407db2, aa8b75a. Not yet run against the real model.
- 2026-12-20: found while reviewing real answers: punishes ranked by first-hit damage (Shinku Hadoken as 400 instead of 2000). User: "Sip" to fix it. RED, then green.
