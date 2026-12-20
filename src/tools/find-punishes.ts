import { tool } from "ai";
import { z } from "zod";
import { findCharacter, findMoves } from "../domain/find.ts";
import type { Character, Move } from "../domain/schema.ts";
import type { Dataset } from "./get-move.ts";

const LIMIT = 15;
const CAVEAT =
  "Candidates by frames only: range, spacing, meter cost and character states are not considered.";

const inputSchema = z.object({
  attacker: z.string().describe("Character who blocked and wants to punish"),
  defender: z.string().describe("Character who performed the blocked move"),
  move: z.string().describe("The blocked move: numpad notation, English name or nickname"),
});

// Air moves, follow-ups and Drive actions cannot be started right after blocking.
// Drive Impact (HPHK) is the only Drive attack that can.
const usableFromNeutral = (m: Move) =>
  !m.input.numpad.startsWith("j.") &&
  !m.input.numpad.includes("~") &&
  m.category !== "taunt" &&
  (m.category !== "drive" || m.input.numpad === "HPHK");

function candidates(attacker: Character, advantage: number) {
  return attacker.moves
    .flatMap((m) =>
      usableFromNeutral(m) && m.startup !== null && m.startup <= advantage && m.damage
        ? [{ name: m.name.en, input: m.input.numpad, startup: m.startup, damage: m.damage }]
        : [],
    )
    .sort((a, b) => b.damage - a.damage);
}

export function findPunishes(data: Dataset, query: z.infer<typeof inputSchema>) {
  const attacker = findCharacter(data.characters, data.glossary, query.attacker);
  const defender = findCharacter(data.characters, data.glossary, query.defender);
  if (!attacker) return { status: "unknown_character" as const, query: query.attacker };
  if (!defender) return { status: "unknown_character" as const, query: query.defender };

  const moves = findMoves(defender, data.glossary, query.move);
  if (!moves.length) {
    return { status: "unknown_move" as const, character: defender.name.en, query: query.move };
  }

  return {
    status: "ok" as const,
    attacker: attacker.name.en,
    defender: defender.name.en,
    caveat: CAVEAT,
    variants: moves.map((m) => {
      const all = m.onBlock !== null && m.onBlock < 0 ? candidates(attacker, -m.onBlock) : [];
      const verdict = () => {
        if (m.onBlock === null) return "no_data" as const;
        if (m.onBlock >= 0) return "safe" as const;
        return all.length ? ("punishable" as const) : ("nothing_fast_enough" as const);
      };
      return {
        name: m.name.en,
        input: m.input.numpad,
        onBlock: m.onBlock,
        verdict: verdict(),
        total: all.length,
        punishes: all.slice(0, LIMIT),
      };
    }),
    sources: [defender, attacker].map((c) => ({ url: c.source.url, fetchedAt: c.source.fetchedAt })),
  };
}

export const findPunishesTool = (data: Dataset) =>
  tool({
    description:
      "Which moves of one character can punish a blocked move of another. Frame data only; always relay the caveat.",
    inputSchema,
    execute: async (query) => findPunishes(data, query),
  });
