# SF6 Consultor

A personal learning project: ask Street Fighter 6 frame data and game mechanics questions in natural language, answered only from the project's own dataset.

**Status:** the chat answers questions about single moves, move filters, character data, punish candidates and general mechanics. Next step: evaluations against the real model.

## Documents

| Document | What it holds |
|----------|---------------|
| [Decisions](docs/decisions.md) | Goal, architecture, stack, model, language |
| [Scope](docs/scope.md) | What version 1 includes and leaves out |
| [Data](docs/data.md) | Data source, verified coverage, gaps, license |
| [Plan](docs/plan.md) | Proposed structure, tools and build steps |
| [Validation](docs/validation.md) | What is checked in the data, and what is not |

## Data attribution

The frame data in `data/upstream/` is copied unmodified from [sf6-sensei](https://github.com/RyoSogawa/sf6-sensei), which derives it from the [SuperCombo Wiki](https://wiki.supercombo.gg/w/Street_Fighter_6). It is licensed under [CC-BY-SA-4.0](https://creativecommons.org/licenses/by-sa/4.0/); see `data/upstream/NOTICE` and `data/upstream/LICENSE`. Street Fighter is a trademark of Capcom. This is an unofficial fan project.

## Nicknames

Add your own slang in `data/own/aliases.json`, then run `npm test`: it fails if a nickname points to a character or input that does not exist.

## Run the chat

Add to `.env` (never committed):

```
GOOGLE_GENERATIVE_AI_API_KEY=   # required, from Google AI Studio
LLM_MODEL=                      # optional, default gemini-3.5-flash-lite
LANGFUSE_PUBLIC_KEY=            # optional, enables tracing
LANGFUSE_SECRET_KEY=
LANGFUSE_BASE_URL=              # region of your Langfuse project
```

Then run `npm run dev` and open http://localhost:3000. Tool calls are printed in the terminal.

## Evaluations

`npm run evals` sends every case in `evals/cases.json` to the real model and reports how many answers are correct; `npm run evals -- <id>` runs one. Each case costs at least two requests of your quota. With Langfuse keys, the cases are synced to the `sf6-consultor` dataset and recorded as an experiment.
