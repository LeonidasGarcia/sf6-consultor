import { beforeAll, describe, expect, it } from "vitest";
import { type Glossary, loadGlossary } from "../domain/glossary.ts";
import { loadCharacters } from "../domain/load-characters.ts";
import type { Character } from "../domain/schema.ts";
import { getMove } from "./get-move.ts";

let characters: Character[];
let glossary: Glossary;
beforeAll(async () => {
  characters = await loadCharacters();
  glossary = await loadGlossary();
});

const ask = (character: string, move: string) =>
  getMove({ characters, glossary }, { character, move });

describe("getMove", () => {
  it("returns the exact values with their source", () => {
    const result = ask("juri", "2HP");

    expect(result.status).toBe("ok");
    expect(result.status === "ok" && result.moves[0]).toMatchObject({
      input: "2HP",
      startup: 8,
      onBlock: -11,
      source: { url: expect.stringContaining("Juri"), fetchedAt: expect.any(String) },
    });
  });

  it("returns every variant", () => {
    const result = ask("juri", "2HP");

    expect(result.status === "ok" && result.moves).toHaveLength(2);
  });

  it("says which part was not found instead of guessing", () => {
    expect(ask("jur", "2HP")).toEqual({ status: "unknown_character", query: "jur" });
    expect(ask("juri", "2H")).toEqual({ status: "unknown_move", character: "Juri", query: "2H" });
  });
});
