# Data validation

Every character file is checked against a Zod schema **before an import is written** and again **when it is loaded**. A file that does not match stops the process and names the field.

## Quick path

`npm run data:import` validates before writing: if it fails, the current data is kept. `npm test` validates the stored files and runs the extra checks below.

## Where it lives

| File | Role |
|------|------|
| `src/domain/schema.ts` | The expected shape of characters and moves |
| `src/domain/load-characters.ts` | Reads the files and applies the schema |
| `src/domain/load-characters.test.ts` | Runs it against the real data |
| `scripts/validate-characters.ts` | Applies the schema to an import before it is written |

## Checked

| Check | Enforced by |
|-------|-------------|
| Every field is present with the expected type | Schema, on load |
| No unknown fields | Schema, on load |
| Move category is one of the known values | Schema, on load |
| There are 32 characters, each with moves | Test |
| Every move belongs to its character | Test |
| A few known values are exact | Test |

## Not checked

- That the numbers match the game.
- That ids or inputs are unique; they are not (see [Data](data.md)).
- The format of text values, such as `active` or the movement distances.
- Value ranges, such as negative startup.
- `alias-overrides.json` and `sa-levels.json`, which are not loaded yet.
