// The only place that knows which provider is used.
import { google } from "@ai-sdk/google";

export const model = google(process.env.LLM_MODEL || "gemini-3.5-flash-lite");
