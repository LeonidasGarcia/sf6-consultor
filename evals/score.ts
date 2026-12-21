import { findCharacter, findMoves } from "../src/domain/find.ts";
import type { Dataset } from "../src/tools/get-move.ts";

export type Expectation = {
  tool?: string | string[]; // any of them is acceptable
  character?: string; // character asked about (the defender in a punish question)
  attacker?: string;
  move?: string; // numpad input
  topic?: string;
  answer?: string[]; // each must appear in the answer
  noFrames?: boolean; // the answer must not state any frame value
};

export type Run = { text: string; calls: { name: string; input: Record<string, unknown> }[] };

// Links and dates contain digits that must not count as answers.
const clean = (text: string) =>
  text
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/\d{4}-\d{2}-\d{2}/g, " ")
    .replace(/(\d)[.,](?=\d{3}(?!\d))/g, "$1")
    .toLowerCase();

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function mentions(text: string, expected: string) {
  if (!/^-?\d+([.,]\d+)?$/.test(expected)) return text.includes(expected.toLowerCase());
  return new RegExp(`(?<![\\d.,])${escape(expected)}(?![\\d]|[.,]\\d)`).test(text);
}

export function score(expected: Expectation, run: Run, data: Dataset): string[] {
  const failures: string[] = [];
  const tools = expected.tool ? [expected.tool].flat() : [];
  const calls = tools.length ? run.calls.filter((c) => tools.includes(c.name)) : run.calls;
  if (expected.tool && !calls.length) {
    failures.push(`expected ${tools.join(" or ")}, called ${run.calls.map((c) => c.name).join(", ") || "nothing"}`);
  }

  const resolve = (value: unknown) =>
    typeof value === "string" ? findCharacter(data.characters, data.glossary, value) : undefined;

  const matches = calls.some(({ name, input }) => {
    const character = resolve(input.character ?? input.defender);
    if (expected.character && character?.id !== expected.character) return false;
    if (expected.attacker && resolve(input.attacker)?.id !== expected.attacker) return false;
    if (expected.topic && input.topic !== expected.topic) return false;
    // search_moves filters by numbers, so it never names the move.
    if (!expected.move || name === "search_moves") return true;
    return (
      !!character &&
      typeof input.move === "string" &&
      findMoves(character, data.glossary, input.move).some((m) => m.input.numpad === expected.move)
    );
  });
  const wantsArguments = expected.character || expected.attacker || expected.move || expected.topic;
  if (wantsArguments && calls.length && !matches) {
    failures.push(`wrong arguments: ${JSON.stringify(calls.map((c) => c.input))}`);
  }

  const text = clean(run.text);
  for (const value of expected.answer ?? []) {
    if (!mentions(text, value)) failures.push(`answer does not say "${value}"`);
  }
  if (expected.noFrames && /\d+\s*frames?/.test(text)) failures.push("states a frame value without data");

  return failures;
}
