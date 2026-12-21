import { MockLanguageModelV4, simulateReadableStream } from "ai/test";
import { describe, expect, it, vi } from "vitest";
import { loadGlossary } from "../domain/glossary.ts";
import { loadCharacters } from "../domain/load-characters.ts";
import { loadMechanics } from "../domain/mechanics.ts";
import { answer } from "./answer.ts";

const usage = {
  inputTokens: { total: 1, noCache: 1, cacheRead: 0, cacheWrite: 0 },
  outputTokens: { total: 1, text: 1, reasoning: 0 },
};

type Part =
  Awaited<ReturnType<MockLanguageModelV4["doStream"]>>["stream"] extends ReadableStream<infer P>
    ? P
    : never;

describe("answer", () => {
  it("runs the requested tool, logs it and hands the data back to the model", async () => {
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    let step = 0;
    const model = new MockLanguageModelV4({
      doStream: async () => ({
        stream: simulateReadableStream<Part>({
          chunks:
            step++ === 0
              ? [
                  {
                    type: "tool-call" as const,
                    toolCallId: "1",
                    toolName: "get_move",
                    input: JSON.stringify({ character: "Juri", move: "2HP" }),
                  },
                  { type: "finish" as const, finishReason: { unified: "tool-calls" as const, raw: undefined }, usage },
                ]
              : [
                  { type: "text-start" as const, id: "t" },
                  { type: "text-delta" as const, id: "t", delta: "Startup 8" },
                  { type: "text-end" as const, id: "t" },
                  { type: "finish" as const, finishReason: { unified: "stop" as const, raw: undefined }, usage },
                ],
        }),
      }),
    });

    const result = answer({
      model,
      data: { characters: await loadCharacters(), glossary: await loadGlossary(), mechanics: await loadMechanics() },
      messages: [{ role: "user", content: "2HP de Juri?" }],
    });

    expect(await result.text).toBe("Startup 8");
    expect(JSON.stringify(model.doStreamCalls[1].prompt)).toContain('"startup":8');
    expect(log).toHaveBeenCalledWith(expect.stringContaining("get_move"));
    log.mockRestore();
  });
});
