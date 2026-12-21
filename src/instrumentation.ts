// Sends traces to Langfuse when its keys are configured; otherwise does nothing.
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;

  const { hasLangfuseKeys, startTelemetry } = await import("./llm/telemetry.ts");
  if (hasLangfuseKeys()) startTelemetry();
}
