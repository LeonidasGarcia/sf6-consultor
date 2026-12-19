import type { Glossary } from "./glossary.ts";
import type { Character, Move } from "./schema.ts";

// Exact matching only: a wrong guess would answer with another move's numbers.
const normalizeName = (text: string) =>
  text.normalize("NFD").toLowerCase().replace(/[^a-z0-9]/g, "");

// Parenthetical notes such as "(FSE Chain)" are variants of the same input.
const normalizeInput = (input: string) =>
  input.replace(/\(.*?\)/g, "").replace(/\s/g, "").toUpperCase();

export function findCharacter(
  characters: Character[],
  glossary: Glossary,
  query: string,
): Character | undefined {
  const wanted = normalizeName(query);
  if (!wanted) return undefined;

  return characters.find((c) =>
    [c.id, c.name.en, ...(glossary.characters[c.id] ?? [])].some(
      (name) => normalizeName(name) === wanted,
    ),
  );
}

export function findMoves(character: Character, glossary: Glossary, query: string): Move[] {
  const name = normalizeName(query);
  if (!name) return [];

  const nicknamed = [glossary.moves.all, glossary.moves[character.id]]
    .flatMap((inputs) => Object.entries(inputs ?? {}))
    .filter(([, nicknames]) => nicknames.some((n) => normalizeName(n) === name))
    .map(([input]) => normalizeInput(input));
  const inputs = new Set(nicknamed.length ? nicknamed : [normalizeInput(query)]);

  const byInput = character.moves.filter((m) => inputs.has(normalizeInput(m.input.numpad)));
  if (byInput.length) return byInput;

  return character.moves.filter((m) =>
    [m.name.en, m.name.en.replace(/\(.*?\)/g, "")].some((n) => normalizeName(n) === name),
  );
}
