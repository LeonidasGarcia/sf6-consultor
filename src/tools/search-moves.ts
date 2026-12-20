import { tool } from "ai";
import { z } from "zod";
import { totalDamage } from "../domain/damage.ts";
import { findCharacter } from "../domain/find.ts";
import { moveSchema } from "../domain/schema.ts";
import type { Dataset } from "./get-move.ts";

const LIMIT = 25;
const bound = (text: string) => z.number().optional().describe(text);

const inputSchema = z.object({
  character: z.string().describe("Character name or nickname"),
  minStartup: bound("Lowest startup in frames"),
  maxStartup: bound("Highest startup in frames"),
  minOnBlock: bound("Lowest advantage on block; 1 means plus on block"),
  maxOnBlock: bound("Highest advantage on block; -4 means punishable by 4 frames or more"),
  minOnHit: bound("Lowest advantage on hit"),
  category: moveSchema.shape.category.optional(),
});

export function searchMoves(data: Dataset, query: z.infer<typeof inputSchema>) {
  const character = findCharacter(data.characters, data.glossary, query.character);
  if (!character) return { status: "unknown_character" as const, query: query.character };

  // A filtered field without a value never matches.
  const within = (value: number | null, min?: number, max?: number) =>
    (min === undefined && max === undefined) ||
    (value !== null && value >= (min ?? -Infinity) && value <= (max ?? Infinity));

  const matches = character.moves.filter(
    (m) =>
      (!query.category || m.category === query.category) &&
      within(m.startup, query.minStartup, query.maxStartup) &&
      within(m.onBlock, query.minOnBlock, query.maxOnBlock) &&
      within(m.onHit, query.minOnHit),
  );

  return {
    status: "ok" as const,
    character: character.name.en,
    total: matches.length,
    moves: matches.slice(0, LIMIT).map((m) => ({
      name: m.name.en,
      input: m.input.numpad,
      startup: m.startup,
      onBlock: m.onBlock,
      onHit: m.onHit,
      totalDamage: totalDamage(m),
      damageText: m.damageText,
    })),
    source: { url: character.source.url, fetchedAt: character.source.fetchedAt },
  };
}

export const searchMovesTool = (data: Dataset) =>
  tool({
    description:
      "List one character's moves that match filters on startup, advantage or category. total says how many matched; the list may be cut.",
    inputSchema,
    execute: async (query) => searchMoves(data, query),
  });
