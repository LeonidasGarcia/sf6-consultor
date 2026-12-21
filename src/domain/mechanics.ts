import { readFile } from "node:fs/promises";
import path from "node:path";

export type Mechanics = {
  topics: { id: string; title: string; text: string }[];
  sources: string;
};

const FILE = path.join(process.cwd(), "data", "own", "mechanics.md");
const SOURCES = "Fuentes";

const slug = (title: string) =>
  title.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");

// Every "## " section is a topic; the last one is the legend of the source keys.
export async function loadMechanics(): Promise<Mechanics> {
  const sections = (await readFile(FILE, "utf8"))
    .replace(/\r\n/g, "\n")
    .split(/^## /m)
    .slice(1)
    .map((section) => {
      const [title, ...body] = section.split("\n");
      return { id: slug(title), title, text: body.join("\n").trim() };
    });

  const sources = sections.find((s) => s.title === SOURCES);
  if (!sources) throw new Error(`${FILE} needs a "## ${SOURCES}" section`);

  return { topics: sections.filter((s) => s !== sources), sources: sources.text };
}
