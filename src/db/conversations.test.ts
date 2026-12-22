import type { UIMessage } from "ai";
import { afterAll, describe, expect, it } from "vitest";
import { closeDb, db } from "./client.ts";
import { deleteConversation, listConversations, loadMessages, saveConversation, titleOf } from "./conversations.ts";

const message = (id: string, role: "user" | "assistant", text: string): UIMessage => ({
  id,
  role,
  parts: [{ type: "text", text }],
});

// These tests need the docker-compose database; they are skipped when it is down.
const databaseUp = await db.execute("select 1").then(
  () => true,
  () => false,
);

describe("titleOf", () => {
  it("uses the first user question, shortened", () => {
    expect(titleOf([message("1", "user", "x".repeat(100))])).toBe(`${"x".repeat(60)}…`);
  });

  it("has a fallback when there is no user text", () => {
    expect(titleOf([])).toBe("Nueva conversación");
  });
});

describe.skipIf(!databaseUp)("conversation storage", () => {
  const id = crypto.randomUUID();
  afterAll(async () => {
    await deleteConversation(id);
    await closeDb();
  });

  it("stores and restores messages in order", async () => {
    await saveConversation(id, [message("a", "user", "hola"), message("b", "assistant", "¿qué tal?")]);

    const restored = await loadMessages(id);

    expect(restored.map((m) => m.id)).toEqual(["a", "b"]);
    expect(restored[1].parts).toEqual([{ type: "text", text: "¿qué tal?" }]);
  });

  it("saving again updates messages instead of duplicating them", async () => {
    await saveConversation(id, [
      message("a", "user", "hola"),
      message("b", "assistant", "¿qué tal?"),
      message("c", "user", "bien"),
    ]);

    expect((await loadMessages(id)).map((m) => m.id)).toEqual(["a", "b", "c"]);
    expect((await listConversations()).filter((c) => c.id === id)).toHaveLength(1);
  });

  it("deleting a conversation removes its messages", async () => {
    const other = crypto.randomUUID();
    await saveConversation(other, [message("z-" + other, "user", "borrar")]);

    await deleteConversation(other);

    expect(await loadMessages(other)).toEqual([]);
  });
});
