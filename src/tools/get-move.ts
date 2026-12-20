import { tool } from "ai";
import { z } from "zod";
import { totalDamage } from "../domain/damage.ts";
import { findCharacter, findMoves } from "../domain/find.ts";
import type { Glossary } from "../domain/glossary.ts";
import type { Character } from "../domain/schema.ts";

export type Dataset = { characters: Character[]; glossary: Glossary };

const inputSchema = z.object({
  character: z.string().describe("Character name or nickname, e.g. Juri"),
  move: z
    .string()
    .describe("Move in numpad notation (2HP, 236K, j.HK), its English name, or a nickname"),
});

export function getMove(data: Dataset, query: z.infer<typeof inputSchema>) {
  const character = findCharacter(data.characters, data.glossary, query.character);
  if (!character) return { status: "unknown_character" as const, query: query.character };

  const moves = findMoves(character, data.glossary, query.move);
  if (!moves.length) {
    return { status: "unknown_move" as const, character: character.name.en, query: query.move };
  }

  return {
    status: "ok" as const,
    character: character.name.en,
    moves: moves.map((m) => ({
      name: m.name.en,
      input: m.input.numpad,
      startup: m.startup,
      active: m.active,
      recovery: m.recovery,
      onBlock: m.onBlock,
      onHit: m.onHit,
      totalDamage: totalDamage(m),
      damageText: m.damageText,
      properties: m.properties,
      source: { url: m.source.url, fetchedAt: m.source.fetchedAt },
    })),
  };
}

export const getMoveTool = (data: Dataset) =>
  tool({
    description:
      "Frame data of one move of one Street Fighter 6 character. Returns every variant that matches.",
    inputSchema,
    execute: async (query) => getMove(data, query),
  });
