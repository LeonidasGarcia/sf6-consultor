import type { UIMessage } from "ai";
import { asc, desc, eq, sql } from "drizzle-orm";
import { db } from "./client.ts";
import { conversations, messages } from "./schema.ts";

const TITLE_LENGTH = 60;

export function titleOf(chat: UIMessage[]): string {
  const first = chat.find((message) => message.role === "user");
  const text = first?.parts.find((part) => part.type === "text")?.text.trim();
  if (!text) return "Nueva conversación";
  return text.length > TITLE_LENGTH ? `${text.slice(0, TITLE_LENGTH)}…` : text;
}

// Saves the whole conversation; messages already stored are updated, not duplicated.
export async function saveConversation(id: string, chat: UIMessage[]) {
  if (chat.length === 0) return;
  await db.transaction(async (tx) => {
    await tx
      .insert(conversations)
      .values({ id, title: titleOf(chat) })
      .onConflictDoUpdate({ target: conversations.id, set: { updatedAt: new Date() } });
    await tx
      .insert(messages)
      .values(chat.map((m, position) => ({ id: m.id, conversationId: id, role: m.role, parts: m.parts, position })))
      .onConflictDoUpdate({
        target: messages.id,
        set: { parts: sql`excluded.parts`, position: sql`excluded.position` },
      });
  });
}

export async function loadMessages(id: string): Promise<UIMessage[]> {
  const rows = await db.select().from(messages).where(eq(messages.conversationId, id)).orderBy(asc(messages.position));
  return rows.map((row) => ({ id: row.id, role: row.role as UIMessage["role"], parts: row.parts }));
}

export function listConversations() {
  return db
    .select({ id: conversations.id, title: conversations.title })
    .from(conversations)
    .orderBy(desc(conversations.updatedAt));
}

export async function deleteConversation(id: string) {
  await db.delete(conversations).where(eq(conversations.id, id));
}
