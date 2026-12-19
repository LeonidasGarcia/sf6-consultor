import { describe, expect, it } from "vitest";
import { resolveCommit } from "./resolve-commit";

const source = JSON.stringify({ commit: "abc123" });

describe("resolveCommit", () => {
  it("defaults to the commit of the current data", () => {
    expect(resolveCommit(undefined, undefined, source)).toEqual({
      commit: "abc123",
      from: "data/upstream/SOURCE.json",
    });
  });

  it("prefers the environment variable over the source file", () => {
    expect(resolveCommit(undefined, "env789", source)).toEqual({
      commit: "env789",
      from: "SF6_DATA_COMMIT",
    });
  });

  it("prefers the argument over everything", () => {
    expect(resolveCommit("def456", "env789", source)).toEqual({
      commit: "def456",
      from: "argument",
    });
  });

  it("ignores an empty environment variable", () => {
    expect(resolveCommit(undefined, "", source).commit).toBe("abc123");
  });

  it("fails clearly when there is no commit anywhere", () => {
    expect(() => resolveCommit(undefined, undefined, "{}")).toThrow(/SOURCE\.json/);
  });
});
