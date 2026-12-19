# SF6 Consultor

A personal learning project: ask Street Fighter 6 frame data and game mechanics questions in natural language, answered only from the project's own dataset.

**Status:** planning. No code yet. Next step: the application plan.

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
