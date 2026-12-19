# Data foundation (plan step 1)

Objective: project setup and validated data import. Branch: `feat/data-foundation`. Delivery: `ask-on-risk`. Test runner: Vitest (`npm test`).

## Specs

- S1: Initialize git in the folder and create the Next.js + TypeScript project (from `docs/plan.md` and the approved "inicializar git en la carpeta, crear el proyecto Next.js e importar los datos").
- S2: Import the sf6-sensei JSON into `data/upstream/`, never edited by hand.
- S3: "All 32 characters load and validate against a schema."
- S4: Keep the data license and attribution with the copied data (assumption, required by CC-BY-SA-4.0).

## Tasks

- [x] T1 (S1) inline: scaffold the project. Commit 94786f8.
- [x] T2 (S2, S3, S4) inline: import script, schema and loader with tests. Commits 528d28f, dd2959c, 2eb62dc.

## Log

- L1: "Si, vamos a ello. Quiero saber como funciona"
- Evidence: RED (loader module missing), then 5/5 tests; typecheck, lint and build pass.
- Finding: move ids are not unique (176 ids, 364 rows); the test and docs/data.md were adjusted, no rows dropped.
- Upstream pinned at 1b617eec3b2d5db39ca31e3e71f6da15b8a5dd9b.
- Next: plan step 2 (lookups and name resolution).
- 2026-12-19: user asked "Si, hazlo" to reading the default commit from data/upstream/SOURCE.json. RED then 8/8 tests; lint, typecheck and import pass with unchanged data.
- 2026-12-19: the user pointed out that 236KK (Demon Raid) and Demon Blade Kick are different inputs. Confirmed: 236K~K. Corrected the explanation: 8 of 176 duplicate ids come from different inputs, 168 from shared inputs.
- 2026-12-19: at the user's request, the branch history was re-segmented into setup, script, data, loader and docs commits.
- 2026-12-19: user agreed ("Sip") to validate during data:import before writing. RED (module missing), then green.
- 2026-12-19: user chose a SF6_DATA_COMMIT variable and asked "podriamos incluir un log que verifique si la version del commit es antigua". RED (new signature and missing module), then green.
