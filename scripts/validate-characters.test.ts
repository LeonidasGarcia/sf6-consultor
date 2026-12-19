import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { validateCharacters } from "./validate-characters";

const ryu = readFileSync("data/upstream/characters/ryu.json", "utf8");

describe("validateCharacters", () => {
  it("accepts valid character files", () => {
    expect(() => validateCharacters([["ryu.json", ryu]])).not.toThrow();
  });

  it("names the file and the field that are wrong", () => {
    const broken = JSON.parse(ryu);
    delete broken.hp;

    expect(() => validateCharacters([["ryu.json", JSON.stringify(broken)]])).toThrow(
      /ryu\.json[\s\S]*hp/,
    );
  });

  it("rejects an empty import, which would erase the data", () => {
    expect(() => validateCharacters([])).toThrow(/No character files/);
  });
});
