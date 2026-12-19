// Takes GitHub's comparison of the imported commit against main.
export function describeFreshness(comparison: {
  ahead_by: number;
  files?: { filename: string }[];
}): string {
  const { ahead_by: behind, files = [] } = comparison;
  if (behind === 0) return "Data commit is up to date with main.";

  const changed = files.filter((f) =>
    /^packages\/data\/src\/generated\/.+\.json$/.test(f.filename),
  ).length;

  return changed
    ? `WARNING: ${behind} commits behind main; ${changed} character files changed.`
    : `${behind} commits behind main; character data is unchanged.`;
}
