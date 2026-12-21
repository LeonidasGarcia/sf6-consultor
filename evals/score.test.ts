import { beforeAll, describe, expect, it } from "vitest";
import { loadGlossary } from "../src/domain/glossary.ts";
import { loadCharacters } from "../src/domain/load-characters.ts";
import type { Dataset } from "../src/tools/get-move.ts";
import { type Expectation, type Run, score } from "./score.ts";

let data: Dataset;
beforeAll(async () => {
  data = { characters: await loadCharacters(), glossary: await loadGlossary() };
});

const expectation: Expectation = { tool: "get_move", character: "juri", move: "2HP", answer: ["-11"] };
const call = { name: "get_move", input: { character: "Juri", move: "2hp" } };
const run = (text: string, calls: Run["calls"] = [call]) => score(expectation, { text, calls }, data);

describe("score", () => {
  it("accepts the right tool, arguments and number", () => {
    expect(run("Es **-11** en bloqueo.")).toEqual([]);
  });

  it("reports each thing that is wrong", () => {
    expect(run("Es -11.", [])).toEqual(expect.arrayContaining([expect.stringContaining("get_move")]));
    expect(run("Es -11.", [{ name: "get_move", input: { character: "Ryu", move: "2HP" } }])).not.toEqual([]);
    expect(run("Es -1 en bloqueo.")).toEqual([expect.stringContaining("-11")]);
  });

  it("accepts any of the listed tools; a filter search has no move to check", () => {
    const either: Expectation = { ...expectation, tool: ["get_move", "search_moves"] };
    const search = { name: "search_moves", input: { character: "Juri" } };

    expect(score(either, { text: "-11", calls: [search] }, data)).toEqual([]);
    expect(score(either, { text: "-11", calls: [{ name: "get_character", input: {} }] }, data)).not.toEqual([]);
  });

  it("does not take a number from a date or a link", () => {
    const only = score({ answer: ["8"] }, { calls: [], text: "Datos de 2026-08-08 en https://x.dev/8" }, data);

    expect(only).not.toEqual([]);
  });

  it("reads thousands separators", () => {
    expect(score({ answer: ["11000"] }, { calls: [], text: "Tiene 11.000 de vida" }, data)).toEqual([]);
  });

  it("fails an invented frame value when there is no data", () => {
    expect(score({ noFrames: true }, { calls: [], text: "Sale en 7 frames." }, data)).not.toEqual([]);
    expect(score({ noFrames: true }, { calls: [], text: "No tengo datos." }, data)).toEqual([]);
  });
});
