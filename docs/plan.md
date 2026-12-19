# Application plan

Approved on 2026-12-19, with Langfuse added for observability and evaluations.

Build the data layer and its tools first, test them without any model, then connect the LLM. A wrong answer can then be traced to the data, the tool or the model.

## Flow

```
Chat UI -> Next.js route -> LLM <-> tools -> data layer -> JSON files
```

## Layout

| Path | Responsibility |
|------|----------------|
| `data/upstream/` | Copied sf6-sensei JSON, never edited by hand |
| `data/own/` | Aliases, Spanish slang, mechanics texts |
| `src/domain/` | Lookups, filters and punish logic; pure TypeScript |
| `src/tools/` | Tool definitions with Zod schemas |
| `src/llm/` | Model configuration and system prompt |
| `src/app/` | Chat UI and API route |
| `evals/` | Questions with known answers |

## Tools

| Tool | Answers |
|------|---------|
| `get_move` | One move of one character |
| `search_moves` | Filters, such as startup or advantage on block |
| `get_character` | Health, dashes, walk speed, throw range |
| `find_punishes` | Candidates by frames only; range and spacing are not considered |
| `get_mechanic` | A general mechanics text |

## Steps

| # | Step | Done when | What you learn |
|---|------|-----------|----------------|
| 1 | Project setup and data import | All 32 characters load and validate against a schema | Data contracts |
| 2 | Domain lookups and name resolution | Tests pass for exact values, aliases and missing data | Grounding starts in the data |
| 3 | First tool and a minimal chat | A question about one move is answered with its source; the tool calls are logged | The tool calling loop |
| 4 | Remaining tools | Filter and punish questions work | Tool design |
| 5 | Mechanics texts | Drive system and Burnout questions work | Context versus retrieval |
| 6 | Evaluation set | A command reports how many answers are correct | Measuring an LLM |

Start a small evaluation set in step 3 and grow it with every step.

## Observability and evaluations

Langfuse Cloud, free Hobby plan.

| Step | What is added |
|------|---------------|
| 3 | Tracing: model calls, tool calls, latency, tokens |
| 3 to 5 | Evaluation cases kept in the repository |
| 6 | Cases synced to Langfuse datasets and run as experiments |

Score with code first: correct tool, correct arguments, correct number in the answer. Use a model as judge only for mechanics explanations.

## Testing

Vitest for `src/domain/` and `src/tools/`, written before the code. Model answers are checked by the evaluations, not by unit tests.

## Risks

- A character or move name resolved to the wrong entry. When ambiguous, the app asks.
- Upstream changes move IDs or nulls fields. Schema validation on import detects it.
- Free tier quotas limit how often evaluations can run.
