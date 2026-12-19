// Sends traces to Langfuse when its keys are configured; otherwise does nothing.
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  if (!process.env.LANGFUSE_PUBLIC_KEY || !process.env.LANGFUSE_SECRET_KEY) return;

  const [{ registerTelemetry }, { LangfuseSpanProcessor }, { LangfuseVercelAiSdkIntegration }, { NodeSDK }] =
    await Promise.all([
      import("ai"),
      import("@langfuse/otel"),
      import("@langfuse/vercel-ai-sdk"),
      import("@opentelemetry/sdk-node"),
    ]);

  new NodeSDK({ spanProcessors: [new LangfuseSpanProcessor()] }).start();
  registerTelemetry(new LangfuseVercelAiSdkIntegration());
}
