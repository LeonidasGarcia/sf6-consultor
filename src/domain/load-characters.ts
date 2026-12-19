import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { z } from "zod";
import { type Character, characterSchema } from "./schema.ts";

const CHARACTERS_DIR = path.join(process.cwd(), "data", "upstream", "characters");

export function parseCharacter(data: unknown): Character {
  const result = characterSchema.safeParse(data);
  if (!result.success) {
    throw new Error(`Invalid character data:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}

export async function loadCharacters(): Promise<Character[]> {
  const files = (await readdir(CHARACTERS_DIR)).filter((f) => f.endsWith(".json")).sort();

  return Promise.all(
    files.map(async (file) => {
      const data = JSON.parse(await readFile(path.join(CHARACTERS_DIR, file), "utf8"));
      return parseCharacter(data);
    }),
  );
}
