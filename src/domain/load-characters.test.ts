import { describe, expect, it } from "vitest";
import { loadCharacters, parseCharacter } from "./load-characters";

describe("imported data", () => {
  it("loads and validates all 32 characters", async () => {
    const characters = await loadCharacters();

    expect(characters).toHaveLength(32);
    expect(characters.every((c) => c.moves.length > 0)).toBe(true);
  });

  it("keeps both moves when different inputs collide on one id", async () => {
    const characters = await loadCharacters();
    const akuma = characters.find((c) => c.id === "akuma");
    const variants = akuma?.moves.filter((m) => m.id === "akuma__236kk");

    expect(variants?.map((m) => [m.name.en, m.input.numpad])).toEqual([
      ["Demon Raid", "236KK"],
      ["Demon Blade Kick", "236K~K"],
    ]);
    for (const c of characters) {
      expect(c.moves.every((m) => m.characterId === c.id)).toBe(true);
    }
  });

  it("returns exact values for a known move", async () => {
    const juri = (await loadCharacters()).find((c) => c.id === "juri");
    const move = juri?.moves.find((m) => m.id === "juri__2hp");

    expect(move).toMatchObject({ startup: 8, recovery: 23, onBlock: -11, damage: 900 });
  });
});

describe("parseCharacter", () => {
  it("rejects a record with a missing field and names it", async () => {
    const [character] = await loadCharacters();
    const broken = structuredClone(character) as unknown as { moves: Record<string, unknown>[] };
    delete broken.moves[0].startup;

    expect(() => parseCharacter(broken)).toThrow(/startup/);
  });

  it("rejects an unknown field, so upstream changes are noticed", async () => {
    const [character] = await loadCharacters();

    expect(() => parseCharacter({ ...character, surprise: 1 })).toThrow(/surprise/);
  });
});
