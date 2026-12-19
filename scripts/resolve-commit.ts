// Precedence: argument, then SF6_DATA_COMMIT, then the commit of the current data.
export function resolveCommit(
  argument: string | undefined,
  variable: string | undefined,
  sourceJson: string,
): { commit: string; from: string } {
  if (argument) return { commit: argument, from: "argument" };
  if (variable) return { commit: variable, from: "SF6_DATA_COMMIT" };

  const { commit } = JSON.parse(sourceJson) as { commit?: string };
  if (!commit) throw new Error("No commit given and none recorded in SOURCE.json");
  return { commit, from: "data/upstream/SOURCE.json" };
}
