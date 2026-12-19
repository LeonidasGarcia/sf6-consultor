# Data validation

Every character file is checked against a Zod schema **when it is loaded**. A file that does not match makes the load fail and names the field.

## Quick path

After importing data, run `npm test`. The import script itself does not validate.

## Where it lives

| File | Role |
|------|------|
| `src/domain/schema.ts` | The expected shape of characters and moves |
| `src/domain/load-characters.ts` | Reads the files and applies the schema |
| `src/domain/load-characters.test.ts` | Runs it against the real data |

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
