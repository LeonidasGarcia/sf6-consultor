import { describe, expect, it } from "vitest";
import { describeFreshness } from "./describe-freshness";

describe("describeFreshness", () => {
  it("says the commit is up to date", () => {
    expect(describeFreshness({ ahead_by: 0, files: [] })).toBe("Data commit is up to date with main.");
  });

  it("warns when main has newer data", () => {
    const comparison = {
      ahead_by: 5,
      files: [
        { filename: "packages/data/src/generated/ryu.json" },
        { filename: "packages/data/src/generated/index.ts" },
        { filename: "README.md" },
      ],
    };

    expect(describeFreshness(comparison)).toBe(
      "WARNING: 5 commits behind main; 1 character files changed.",
    );
  });

  it("does not warn about newer commits that leave the data alone", () => {
    expect(describeFreshness({ ahead_by: 2, files: [{ filename: "README.md" }] })).toBe(
      "2 commits behind main; character data is unchanged.",
    );
  });
});
