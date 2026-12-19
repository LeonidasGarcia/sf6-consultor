import { readFile } from "node:fs/promises";
import path from "node:path";
import { z } from "zod";

// Our own nicknames. `moves` maps character id (or "all") to input to nicknames.
const nicknames = z.array(z.string().min(1));

export const glossarySchema = z.strictObject({
  characters: z.record(z.string(), nicknames),
  moves: z.record(z.string(), z.record(z.string(), nicknames)),
});

export type Glossary = z.infer<typeof glossarySchema>;

const GLOSSARY_FILE = path.join(process.cwd(), "data", "own", "aliases.json");

export async function loadGlossary(): Promise<Glossary> {
  return glossarySchema.parse(JSON.parse(await readFile(GLOSSARY_FILE, "utf8")));
}
