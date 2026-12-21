import { tool } from "ai";
import { z } from "zod";
import type { Mechanics } from "../domain/mechanics.ts";

// Source keys such as "[J, D]" are resolved here, so the model never sees the whole legend.
const CITATION = / ?\[([A-Z]{1,2}(?:, [A-Z]{1,2})*)\]/g;

function citedSources(text: string, legend: string): string[] {
  const keys = new Set([...text.matchAll(CITATION)].flatMap((match) => match[1].split(", ")));

  return legend.split("\n").flatMap((line) => {
    const entry = /^- \*\*([A-Z]{1,2})\*\*: (.*)$/.exec(line);
    return entry && keys.has(entry[1]) ? [entry[2]] : [];
  });
}

export function getMechanic(mechanics: Mechanics, { topic }: { topic: string }) {
  const found = mechanics.topics.find((t) => t.id === topic);
  if (!found) throw new Error(`Unknown topic: ${topic}`);

  return {
    title: found.title,
    text: found.text.replace(CITATION, ""),
    hasUnconfirmed: found.text.includes("⚠"),
    sources: citedSources(found.text, mechanics.sources),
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
