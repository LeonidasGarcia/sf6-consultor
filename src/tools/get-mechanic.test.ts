import { beforeAll, describe, expect, it } from "vitest";
import { loadMechanics, type Mechanics } from "../domain/mechanics.ts";
import { getMechanic } from "./get-mechanic.ts";

let mechanics: Mechanics;
beforeAll(async () => {
  mechanics = await loadMechanics();
});

describe("getMechanic", () => {
  it("exposes every section except the source list as a topic", () => {
    const topics = mechanics.topics.map((t) => t.id);

    expect(topics).toEqual(expect.arrayContaining(["burnout", "drive-rush", "agarres"]));
    expect(topics).not.toContain("fuentes");
  });

  it("returns the text of a topic with only the sources it cites", () => {
    const result = getMechanic(mechanics, { topic: "burnout" });

    expect(result).toMatchObject({ title: "Burnout", hasUnconfirmed: true });
    expect(result.text).toContain("20 segundos");
    expect(result.sources.join("\n")).toContain("confirmado por el autor");
    // The Burnout section never cites the patch article.
    expect(result.sources.join("\n")).not.toContain("parche del 17/12/2026");
    expect(result.text).not.toMatch(/\[[A-Z]{1,2}(, [A-Z]{1,2})*\]/);
  });

  it("flags only topics with unconfirmed statements", () => {
    expect(getMechanic(mechanics, { topic: "drive-rush" }).hasUnconfirmed).toBe(false);
  });
});
