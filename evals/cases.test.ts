import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { loadCharacters } from "../src/domain/load-characters.ts";

type Case = {
  id: string;
  question: string;
  expect: { noData: true } | { character: string; input: string; field: string; value: number };
};

const cases: Case[] = JSON.parse(readFileSync("evals/cases.json", "utf8"));

// Guards the answer key: a data update must not leave stale expected values.
describe("evaluation cases", () => {
  it("expect values that match the current data", async () => {
    const characters = await loadCharacters();

    for (const { id, expect: wanted } of cases) {
      if ("noData" in wanted) continue;
      const move = characters
        .find((c) => c.id === wanted.character)
        ?.moves.find((m) => m.input.numpad === wanted.input);

      expect(move?.[wanted.field as keyof typeof move], id).toBe(wanted.value);
    }
  });
});
