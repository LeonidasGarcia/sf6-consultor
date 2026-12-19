// The commit recorded in data/upstream/SOURCE.json is the single pin of the data version.
export function resolveCommit(argument: string | undefined, sourceJson: string): string {
  const commit = argument ?? (JSON.parse(sourceJson) as { commit?: string }).commit;
  if (!commit) throw new Error("No commit given and none recorded in SOURCE.json");
  return commit;
}
