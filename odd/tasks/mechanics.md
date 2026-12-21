# Mechanics texts (plan step 5)

Objective: "Drive system and Burnout questions work." Branch: `feat/mechanics`. Delivery: `ask-on-risk`. Test runner: Vitest (`npm test`).

## Specs

- S1: `get_mechanic` returns one topic of `data/own/mechanics.md` with its sources.
- S2: Unconfirmed statements (marked ⚠) are reported as unconfirmed.
- S3: "Barra ganada al escapar un agarra = 0.5 / Drive Reversal en bloqueo = -6 / Drive Rush desde parry = 1.5 barras / Duracion de burnout = Es completamente variable dependiendo de las acciones del  jugador. 20 segundos en idle"

## Tasks

- [x] T1 (S3) inline: apply the player's corrections
- [x] T2 (S1, S2) inline: loader, tool, prompt and chat wiring

## Log

- L1: the user's corrections quoted in S3.
- Evidence: RED (missing module), then green; lint and types pass. Not yet run against the real model. The Perfect Parry direction rule stays marked unconfirmed.
- 2026-12-21: both questions answered correctly by the real model, but every answer listed all sources. User: "Si, dale". Fixed: only cited sources are returned. README status updated.
