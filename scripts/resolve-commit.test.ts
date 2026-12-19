import { describe, expect, it } from "vitest";
import { resolveCommit } from "./resolve-commit";

const source = JSON.stringify({ commit: "abc123" });

describe("resolveCommit", () => {
  it("defaults to the commit of the current data", () => {
    expect(resolveCommit(undefined, source)).toBe("abc123");
  });

  it("prefers the commit given as argument", () => {
    expect(resolveCommit("def456", source)).toBe("def456");
  });

  it("fails clearly when the source file has no commit", () => {
    expect(() => resolveCommit(undefined, "{}")).toThrow(/SOURCE\.json/);
  });
});
