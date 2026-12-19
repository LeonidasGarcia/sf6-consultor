import { beforeAll, describe, expect, it } from "vitest";
import { findCharacter, findMoves } from "./find.ts";
import { type Glossary, loadGlossary } from "./glossary.ts";
import { loadCharacters } from "./load-characters.ts";
import type { Character } from "./schema.ts";

let characters: Character[];
let glossary: Glossary;
beforeAll(async () => {
  characters = await loadCharacters();
  glossary = await loadGlossary();
});

const byId = (id: string) => characters.find((c) => c.id === id);

describe("own glossary", () => {
  it("only names characters that exist, without clashes", () => {
    for (const [id, nicknames] of Object.entries(glossary.characters)) {
      expect(byId(id), id).toBeDefined();
      for (const nickname of nicknames) {
        expect(findCharacter(characters, glossary, nickname)?.id, nickname).toBe(id);
      }
    }
  });

  it("only points to inputs that exist for that character", () => {
    for (const [id, inputs] of Object.entries(glossary.moves)) {
      if (id === "all") continue;
      for (const input of Object.keys(inputs)) {
        expect(byId(id)?.moves.some((m) => m.input.numpad === input), `${id} ${input}`).toBe(true);
      }
    }
  });

  it("resolves every shared nickname for every character", () => {
    for (const nickname of Object.values(glossary.moves.all ?? {}).flat()) {
      for (const c of characters) {
        expect(findMoves(c, glossary, nickname), `${c.id}: ${nickname}`).not.toHaveLength(0);
      }
    }
  });
});
