import { beforeAll, describe, expect, it } from "vitest";
import { findCharacter, findMoves } from "./find.ts";
import type { Glossary } from "./glossary.ts";
import { loadCharacters } from "./load-characters.ts";
import type { Character } from "./schema.ts";

const glossary: Glossary = {
  characters: { m_bison: ["dictador"] },
  moves: {
    all: { HPHK: ["drive impact"] },
    ken: { "623HP": ["shoryu fuerte"] },
  },
};

let characters: Character[];
beforeAll(async () => {
  characters = await loadCharacters();
});

const character = (query: string) => findCharacter(characters, glossary, query);
const moves = (who: string, query: string) =>
  findMoves(character(who)!, glossary, query).map((m) => m.input.numpad);

describe("findCharacter", () => {
  it.each([
    ["Juri", "juri"],
    ["chun li", "chunli"],
    ["deejay", "dee_jay"],
    ["m.bison", "m_bison"],
    ["Dictador", "m_bison"],
  ])("resolves %s", (query, id) => {
    expect(character(query)?.id).toBe(id);
  });

  it("does not guess", () => {
    expect(character("jur")).toBeUndefined();
    expect(character("")).toBeUndefined();
  });
});

describe("findMoves", () => {
  it("returns every variant of an input", () => {
    expect(moves("juri", "2hp")).toEqual(["2HP", "2HP (FSE Chain)"]);
  });

  it("keeps follow-ups apart from the move they come from", () => {
    expect(moves("akuma", "236KK")).toEqual(["236KK"]);
    expect(moves("akuma", "236K~K")).toEqual(["236K~K"]);
  });

  it("finds by name, ignoring case and punctuation", () => {
    expect(moves("akuma", "demon blade kick")).toContain("236K~K");
  });

  it("finds by nickname, for one character or for all", () => {
    expect(moves("ken", "Shoryu fuerte")).toEqual(["623HP"]);
    expect(moves("juri", "drive impact")).toContain("HPHK");
  });

  it("returns nothing when there is no exact match", () => {
    expect(moves("juri", "2H")).toEqual([]);
    expect(moves("juri", "")).toEqual([]);
  });
});
