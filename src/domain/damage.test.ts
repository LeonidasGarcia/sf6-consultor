import { describe, expect, it } from "vitest";
import { totalDamage } from "./damage.ts";

const total = (damageText: string | null, damage: number | null = null) =>
  totalDamage({ damage, damageText });

describe("totalDamage", () => {
  it("uses the number when there is no text", () => {
    expect(total(null, 900)).toBe(900);
    expect(total(null)).toBeNull();
  });

  it("adds every hit", () => {
    expect(total("800x2")).toBe(1600);
    expect(total("400x5 (2000)")).toBe(2000);
    expect(total("200x7,1000 (2400)")).toBe(2400);
    expect(total("600,500,400 (1500)")).toBe(1500);
  });

  it("keeps the base value of a single hit, whatever the note says", () => {
    expect(total("4000 (3600)")).toBe(4000);
    expect(total("1400(800)")).toBe(1400);
    expect(total("600 (300x2)")).toBe(600);
  });

  it("does not guess unclear formats", () => {
    for (const text of ["4000~4600", "500[800]", "500 recoverable", "200,(1300~1900)", "200,600 (900)"]) {
      expect(total(text), text).toBeNull();
    }
  });
});
