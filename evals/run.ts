// Usage: npm run evals [-- <case id> ...]
// Every case costs at least two model requests of your quota.
import { readFile } from "node:fs/promises";
import { setTimeout as sleep } from "node:timers/promises";
import { loadGlossary } from "../src/domain/glossary.ts";
import { loadCharacters } from "../src/domain/load-characters.ts";
import { loadMechanics } from "../src/domain/mechanics.ts";
import { answer } from "../src/llm/answer.ts";
import { model } from "../src/llm/model.ts";
import { hasLangfuseKeys, startTelemetry } from "../src/llm/telemetry.ts";
import { type Expectation, type Run, score } from "./score.ts";

const DATASET = "sf6-consultor";
const PAUSE_MS = 5_000;
const RETRY_MS = 30_000;

type Case = { id: string; question: string; expect: Expectation };
type Outcome = { id: string; failures: string[]; error?: string; answer?: string };

const all: Case[] = JSON.parse(await readFile("evals/cases.json", "utf8"));
const wanted = process.argv.slice(2);
const cases = wanted.length ? all.filter((c) => wanted.includes(c.id)) : all;
if (!cases.length) throw new Error(`No case matches: ${wanted.join(", ")}`);

const data = {
  characters: await loadCharacters(),
  glossary: await loadGlossary(),
  mechanics: await loadMechanics(),
};

async function ask(question: string): Promise<Run> {
  const result = answer({ model, data, messages: [{ role: "user", content: question }] });
  const run: Run = { text: "", calls: [] };

  for await (const part of result.stream) {
    if (part.type === "error") throw part.error;
    if (part.type === "text-delta") run.text += part.text;
    if (part.type === "tool-call") {
      run.calls.push({ name: part.toolName, input: part.input as Record<string, unknown> });
    }
  }
  return run;
}

// A provider error says nothing about the answer, so it is retried once and then reported apart.
async function evaluate({ id, question, expect }: Case): Promise<Outcome> {
  await sleep(PAUSE_MS);
  for (let attempt = 1; ; attempt++) {
    try {
      const run = await ask(question);
      return { id, failures: score(expect, run, data), answer: run.text };
    } catch (error) {
      if (attempt === 2) return { id, failures: [], error: (error as Error).message };
      await sleep(RETRY_MS);
    }
  }
}

const outcomes: Outcome[] = [];

if (hasLangfuseKeys()) {
  const { LangfuseClient } = await import("@langfuse/client");
  const sdk = startTelemetry();
  const langfuse = new LangfuseClient();

  await langfuse.api.datasets.create({ name: DATASET });
  for (const c of cases) {
    await langfuse.dataset.createItem({
      datasetName: DATASET,
      id: `${DATASET}-${c.id}`,
      input: c,
      expectedOutput: c.expect,
    });
  }

  const dataset = await langfuse.dataset.get(DATASET);
  const selected = new Set(cases.map((c) => `${DATASET}-${c.id}`));
  await langfuse.experiment.run({
    name: `evals ${model.modelId}`,
    data: dataset.items.filter((item) => selected.has(item.id)),
    maxConcurrency: 1,
    task: async (item) => {
      const outcome = await evaluate(item.input as Case);
      outcomes.push(outcome);
      return outcome;
    },
    evaluators: [
      async ({ output }) => {
        const { failures, error } = output as Outcome;
        // No score for provider errors: they are not wrong answers.
        return error ? [] : { name: "correct", value: failures.length ? 0 : 1, comment: failures.join("; ") };
      },
    ],
  });

  await langfuse.flush();
  await sdk.shutdown();
} else {
  for (const c of cases) outcomes.push(await evaluate(c));
}

for (const { id, failures, error, answer: text } of outcomes) {
  console.log(`${error ? "ERROR" : failures.length ? "FAIL " : "PASS "} ${id}`);
  for (const failure of failures) console.log(`      ${failure}`);
  if (error) console.log(`      ${error}`);
  if (failures.length) console.log(`      answered: ${text?.replace(/\s+/g, " ").slice(0, 200)}`);
}

const errors = outcomes.filter((o) => o.error).length;
const passed = outcomes.filter((o) => !o.error && !o.failures.length).length;
console.log(`\n${passed}/${outcomes.length - errors} correct with ${model.modelId}; ${errors} provider errors.`);
