import type { Move } from "./schema.ts";

const HITS = /^\d+(x\d+)?(,\d+(x\d+)?)*$/;

// Upstream `damage` is often only the first hit; `damageText` lists them all.
// Returns null when the text does not allow a safe total.
export function totalDamage({ damage, damageText }: Pick<Move, "damage" | "damageText">): number | null {
  if (damageText === null) return damage;

  const [, list = "", note] = /^([^\s(]+)\s*(?:\((.*)\))?$/.exec(damageText) ?? [];
  if (!HITS.test(list)) return null;

  const hits = list.split(",").map((hit) => hit.split("x").map(Number));
  // For a single hit the note is a conditional value, not the total.
  if (hits.length === 1 && hits[0].length === 1) return hits[0][0];

  const sum = hits.reduce((acc, [value, times = 1]) => acc + value * times, 0);
  const stated = note && /^\d+$/.test(note) ? Number(note) : undefined;
  return note === undefined || stated === sum ? sum : null;
}
