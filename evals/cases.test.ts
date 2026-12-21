import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { loadCharacters } from "../src/domain/load-characters.ts";
import { loadMechanics } from "../src/domain/mechanics.ts";

type Case = {
  id: string;
  guard?: { topic: string; contains: string } | { character: string; input?: string; field: string; value: number };
};

const cases: Case[] = JSON.parse(readFileSync("evals/cases.json", "utf8"));

// Guards the answer key: a data update must not leave stale expected values.
describe("evaluation cases", () => {
  it("expect values that match the current data", async () => {
    const characters = await loadCharacters();
    const { topics } = await loadMechanics();

    expect(new Set(cases.map((c) => c.id)).size).toBe(cases.length);
    for (const { id, guard } of cases) {
      if (!guard) continue;
      if ("topic" in guard) {
        expect(topics.find((t) => t.id === guard.topic)?.text, id).toContain(guard.contains);
        continue;
      }
      const character = characters.find((c) => c.id === guard.character);
      // Without an input the expected value belongs to the character itself.
      const record = guard.input ? character?.moves.find((m) => m.input.numpad === guard.input) : character;

      expect((record as Record<string, unknown> | undefined)?.[guard.field], id).toBe(guard.value);
    }
  });
});
