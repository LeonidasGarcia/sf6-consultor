// Downloads the upstream data at a pinned commit into data/upstream/.
// Commit precedence: argument, SF6_DATA_COMMIT (.env), then SOURCE.json.
// Usage: npm run data:import [-- <commit>]
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { describeFreshness } from "./describe-freshness.ts";
import { resolveCommit } from "./resolve-commit.ts";
import { validateCharacters } from "./validate-characters.ts";

const REPO = "RyoSogawa/sf6-sensei";
const root = path.join(import.meta.dirname, "..", "data", "upstream");
const { commit, from } = resolveCommit(
  process.argv[2],
  process.env.SF6_DATA_COMMIT,
  await readFile(path.join(root, "SOURCE.json"), "utf8"),
);
console.log(`Using commit ${commit.slice(0, 7)} from ${from}`);

async function download(url: string): Promise<string> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response.text();
}

const raw = (file: string) =>
  download(`https://raw.githubusercontent.com/${REPO}/${commit}/${file}`);

// Informative only: a failed check must not block the import.
try {
  const url = `https://api.github.com/repos/${REPO}/compare/${commit}...main`;
  console.log(describeFreshness(JSON.parse(await download(url))));
} catch (error) {
  console.log(`Could not check how old the commit is: ${(error as Error).message}`);
}

const listing: { name: string }[] = JSON.parse(
  await download(
    `https://api.github.com/repos/${REPO}/contents/packages/data/src/generated?ref=${commit}`,
  ),
);

const files = [
  ...listing
    .filter((f) => f.name.endsWith(".json"))
    .map((f) => [`packages/data/src/generated/${f.name}`, `characters/${f.name}`]),
  ["packages/data/src/alias-overrides.json", "alias-overrides.json"],
  ["packages/data/src/sa-levels.json", "sa-levels.json"],
  ["LICENSE", "LICENSE"],
  ["NOTICE", "NOTICE"],
];

// Download everything before touching disk, so a failure keeps the current data.
const contents = await Promise.all(files.map(([from]) => raw(from)));

validateCharacters(
  files.flatMap(([, to], i): [string, string][] =>
    to.startsWith("characters/") ? [[to, contents[i]]] : [],
  ),
);

await rm(root, { recursive: true, force: true });
await mkdir(path.join(root, "characters"), { recursive: true });
await Promise.all(files.map(([, to], i) => writeFile(path.join(root, to), contents[i])));
await writeFile(
  path.join(root, "SOURCE.json"),
  `${JSON.stringify({ repository: `https://github.com/${REPO}`, commit }, null, 2)}\n`,
);

console.log(`Imported ${files.length} files from ${REPO}@${commit.slice(0, 7)}`);
