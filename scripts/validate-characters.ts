import { parseCharacter } from "../src/domain/load-characters.ts";

export function validateCharacters(files: [name: string, content: string][]): void {
  if (files.length === 0) throw new Error("No character files to import");

  for (const [name, content] of files) {
    try {
      parseCharacter(JSON.parse(content));
    } catch (error) {
      throw new Error(`${name}: ${(error as Error).message}`);
    }
  }
}
