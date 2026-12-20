import { tool } from "ai";
import { z } from "zod";
import { findCharacter } from "../domain/find.ts";
import type { Dataset } from "./get-move.ts";

const inputSchema = z.object({
  character: z.string().describe("Character name or nickname"),
});

export function getCharacter(data: Dataset, query: z.infer<typeof inputSchema>) {
  const character = findCharacter(data.characters, data.glossary, query.character);
  if (!character) return { status: "unknown_character" as const, query: query.character };

  return {
    status: "ok" as const,
    character: character.name.en,
    hp: character.hp,
    movement: character.movement,
    source: { url: character.source.url, fetchedAt: character.source.fetchedAt },
  };
}

export const getCharacterTool = (data: Dataset) =>
  tool({
    description:
      "Health and movement data of one character: walk speed, dashes, jumps, throw range, Drive Rush distances.",
    inputSchema,
    execute: async (query) => getCharacter(data, query),
  });
