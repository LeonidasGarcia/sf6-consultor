import { beforeAll, describe, expect, it } from "vitest";
import { loadGlossary } from "../domain/glossary.ts";
import { loadCharacters } from "../domain/load-characters.ts";
import { findPunishes } from "./find-punishes.ts";
import type { Dataset } from "./get-move.ts";

let data: Dataset;
beforeAll(async () => {
  data = { characters: await loadCharacters(), glossary: await loadGlossary() };
});

const punish = (attacker: string, defender: string, move: string) => {
  const result = findPunishes(data, { attacker, defender, move });
  if (result.status !== "ok") throw new Error(result.status);
  return result;
};

describe("findPunishes", () => {
  it("lists moves fast enough for the advantage on block", () => {
    const [variant] = punish("ryu", "juri", "2HP").variants;

    expect(variant).toMatchObject({ onBlock: -11, verdict: "punishable" });
    expect(variant.punishes.length).toBeGreaterThan(0);
    expect(variant.punishes.every((p) => p.startup <= 11)).toBe(true);
  });

  it("only offers moves usable right after blocking", () => {
    const inputs = punish("ryu", "juri", "2HP").variants[0].punishes.map((p) => p.input);

    expect(inputs.filter((i) => i.startsWith("j.") || i.includes("~"))).toEqual([]);
    expect(inputs).not.toContain("MPMK");
    expect(inputs).not.toContain("6HPHK");
  });

  it("orders by the damage of every hit, not just the first", () => {
    const { punishes } = punish("ryu", "juri", "2HP").variants[0];
    const totals = punishes.map((p) => p.totalDamage as number);

    expect(totals).toEqual([...totals].sort((a, b) => b - a));
    expect(punishes.find((p) => p.name === "Shinku Hadoken")).toMatchObject({
      totalDamage: 2000,
      damageText: "400x5 (2000)",
    });
  });

  it("says when a move is not negative on block", () => {
    const [variant] = punish("juri", "ryu", "6HP").variants;

    expect(variant).toMatchObject({ onBlock: 3, verdict: "safe", punishes: [] });
  });

  it("does not call a move punishable when nothing is fast enough", () => {
    const [variant] = punish("juri", "ryu", "5LP").variants;

    expect(variant).toMatchObject({ onBlock: -1, verdict: "nothing_fast_enough", punishes: [] });
  });

  it("says when there is no block data", () => {
    const [variant] = punish("juri", "ryu", "MPMK").variants;

    expect(variant).toMatchObject({ verdict: "no_data", punishes: [] });
  });

  it("says which part was not found", () => {
    expect(findPunishes(data, { attacker: "x", defender: "juri", move: "2HP" }).status).toBe(
      "unknown_character",
    );
    expect(findPunishes(data, { attacker: "ryu", defender: "juri", move: "9Z" }).status).toBe(
      "unknown_move",
    );
  });
});
