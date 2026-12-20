# Data

Frame data comes from the JSON files of [sf6-sensei](https://github.com/RyoSogawa/sf6-sensei) (`packages/data/src/generated`), one file per character.

## Source facts

- The project is an MCP server, not a REST API. The plan is to use its JSON directly.
- Its data is derived from the SuperCombo wiki.
- Updates are manual. According to its history, the 2026-12-06 refresh was applied only partially.
- Records carry their own fetch date, ranging from 2026-08-19 to 2026-12-06.

## Verified coverage

Measured on 2026-12-19 over the `main` branch: 32 characters, 2442 moves.

| Field | Moves with a value |
|-------|--------------------|
| Active | 2442 |
| Notes | 2422 |
| Startup | 2410 |
| Recovery | 2306 |
| Properties | 2204 |
| Damage | 2117 |
| On hit | 2063 |
| On block | 1900 |
| Attack range | 1633 (all 80 throws included) |
| After Drive Rush | 510 |
| Drive Rush cancel | 317 |

An empty field may mean "not applicable" or "unknown"; this has not been checked.

**`damage` is often only the first hit.** `damageText` lists every hit (`400x5 (2000)`). `src/domain/damage.ts` computes the total only for clear formats and returns null otherwise.

**Move ids are not unique**: 176 ids cover 364 rows. Do not look moves up by id; use `input.numpad`.

- 168 ids repeat because variants really share an input (for example, block and recovery versions).
- 8 ids collide although the inputs differ, apparently because the id drops characters such as `~`. Akuma: `236KK` (OD Demon Raid) and `236K~K` (Demon Blade Kick, a follow-up) are both `akuma__236kk`.
- An input is not unique either (169 cases), so a lookup must return every match.

## Gaps

| Gap | State | Candidate source |
|-----|-------|------------------|
| Drive system, Burnout | No general explanation; Burnout only appears in 89 move notes | Own texts, supported by the [SuperCombo glossary](https://srk.shib.live/w/Street_Fighter_6/Glossary) |
| Combos and strategies | Missing | SuperCombo character pages |
| Patch history | Missing | Official Capcom notes |
| Lore | Missing | Official Capcom profiles |

## License

- Upstream code is MIT; the frame data is **CC-BY-SA-4.0**.
- Redistributing it requires attribution, indicating changes, and sharing under the same license.
- Terms for copying text from the wiki or from Capcom have not been reviewed.

## Updating

`npm run data:import` picks the commit in this order: argument (`-- <commit>`), `SF6_DATA_COMMIT` in `.env`, then `data/upstream/SOURCE.json`. It reports which one it used and whether `main` has newer data. A value left in `.env` overrides the recorded commit.
