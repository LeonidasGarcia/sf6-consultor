import {
  convertToModelMessages,
  generateId,
  createUIMessageStreamResponse,
  toUIMessageStream,
  type UIMessage,
} from "ai";
import { z } from "zod";
import { saveConversation } from "@/db/conversations.ts";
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
  const { id, messages }: { id: string; messages: UIMessage[] } = await request.json();
  if (!z.uuid().safeParse(id).success) return Response.json({ error: "invalid id" }, { status: 400 });

  const result = answer({
    model,
    data: await (data ??= loadData()),
    messages: await convertToModelMessages(messages),
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({
      stream: result.stream,
      originalMessages: messages,
      generateMessageId: generateId,
      // Save once the answer is complete; a failed save must not break the reply.
      onEnd: ({ messages: complete }) => saveConversation(id, complete).catch(console.error),
      onError: (error) => {
        console.error(error);
        return "No se pudo responder. Revisa la terminal del servidor.";
      },
    }),
  });
}
