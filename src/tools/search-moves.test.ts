import { beforeAll, describe, expect, it } from "vitest";
import { loadGlossary } from "../domain/glossary.ts";
import { loadCharacters } from "../domain/load-characters.ts";
import { getCharacter } from "./get-character.ts";
import type { Dataset } from "./get-move.ts";
import { searchMoves } from "./search-moves.ts";

let data: Dataset;
beforeAll(async () => {
  data = { characters: await loadCharacters(), glossary: await loadGlossary() };
});

const search = (query: Parameters<typeof searchMoves>[1]) => {
  const result = searchMoves(data, query);
  if (result.status !== "ok") throw new Error(result.status);
  return result;
};

describe("searchMoves", () => {
  it("filters by startup range", () => {
    const { moves } = search({ character: "ryu", minStartup: 4, maxStartup: 4 });

    expect(moves.map((m) => m.input)).toEqual(expect.arrayContaining(["5LP", "2LP"]));
    expect(moves.every((m) => m.startup === 4)).toBe(true);
  });

  it("never matches a null value", () => {
    const { moves } = search({ character: "ryu", minOnBlock: -999 });

    expect(moves.every((m) => m.onBlock !== null)).toBe(true);
  });

  it("filters by category and combines filters", () => {
    const { moves } = search({ character: "ryu", category: "normal", minOnBlock: 1 });

    expect(moves.every((m) => (m.onBlock as number) >= 1)).toBe(true);
  });

  it("reports how many matched when the list is cut", () => {
    const result = search({ character: "ryu" });

    expect(result.moves).toHaveLength(25);
    expect(result.total).toBeGreaterThan(25);
  });

  it("does not guess the character", () => {
    expect(searchMoves(data, { character: "ry" })).toEqual({ status: "unknown_character", query: "ry" });
  });
});

describe("getCharacter", () => {
  it("returns health and movement with their source", () => {
    expect(getCharacter(data, { character: "gief" })).toMatchObject({
      status: "ok",
      character: "Zangief",
      hp: 11000,
      movement: { throwRange: expect.any(String) },
      source: { url: expect.any(String), fetchedAt: expect.any(String) },
    });
  });

  it("does not guess", () => {
    expect(getCharacter(data, { character: "zang" }).status).toBe("unknown_character");
  });
});
