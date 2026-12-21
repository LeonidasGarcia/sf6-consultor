import { tool } from "ai";
import { z } from "zod";
import type { Mechanics } from "../domain/mechanics.ts";

export function getMechanic(mechanics: Mechanics, { topic }: { topic: string }) {
  const found = mechanics.topics.find((t) => t.id === topic);
  if (!found) throw new Error(`Unknown topic: ${topic}`);

  return {
    title: found.title,
    text: found.text,
    hasUnconfirmed: found.text.includes("⚠"),
    sources: mechanics.sources,
  };
}

export const getMechanicTool = (mechanics: Mechanics) =>
  tool({
    description:
      "General game mechanics (Drive system, Burnout, throws, counters, Super Art), one topic per call.",
    inputSchema: z.object({
      topic: z
        .enum(mechanics.topics.map((t) => t.id))
        .describe(mechanics.topics.map((t) => `${t.id}: ${t.title}`).join("; ")),
    }),
    execute: async (query) => getMechanic(mechanics, query),
  });
