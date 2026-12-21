import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { loadCharacters } from "../src/domain/load-characters.ts";
import { loadMechanics } from "../src/domain/mechanics.ts";

type Case = {
  id: string;
  question: string;
  expect: { noData: true } | { topic: string; contains: string } | { character: string; input?: string; field: string; value: number };
};

const cases: Case[] = JSON.parse(readFileSync("evals/cases.json", "utf8"));

// Guards the answer key: a data update must not leave stale expected values.
describe("evaluation cases", () => {
  it("expect values that match the current data", async () => {
    const characters = await loadCharacters();
    const { topics } = await loadMechanics();

    for (const { id, expect: wanted } of cases) {
      if ("noData" in wanted) continue;
      if ("topic" in wanted) {
        expect(topics.find((t) => t.id === wanted.topic)?.text, id).toContain(wanted.contains);
        continue;
      }
      const character = characters.find((c) => c.id === wanted.character);
      // Without an input the expected value belongs to the character itself.
      const record = wanted.input
        ? character?.moves.find((m) => m.input.numpad === wanted.input)
        : character;

      expect((record as Record<string, unknown> | undefined)?.[wanted.field], id).toBe(wanted.value);
    }
  });
});
