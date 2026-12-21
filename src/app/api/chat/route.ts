import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  toUIMessageStream,
  type UIMessage,
} from "ai";
import { loadGlossary } from "@/domain/glossary.ts";
import { loadCharacters } from "@/domain/load-characters.ts";
import { loadMechanics } from "@/domain/mechanics.ts";
import { answer } from "@/llm/answer.ts";
import { model } from "@/llm/model.ts";

// Loaded and validated once per server process.
let data: ReturnType<typeof loadData> | undefined;
const loadData = async () => ({
  characters: await loadCharacters(),
  glossary: await loadGlossary(),
  mechanics: await loadMechanics(),
});

export async function POST(request: Request) {
  const { messages }: { messages: UIMessage[] } = await request.json();

  const result = answer({
    model,
    data: await (data ??= loadData()),
    messages: await convertToModelMessages(messages),
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({
      stream: result.stream,
      onError: (error) => {
        console.error(error);
        return "No se pudo responder. Revisa la terminal del servidor.";
      },
    }),
  });
}
