import { index, integer, jsonb, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import type { UIMessage } from "ai";

export const conversations = pgTable("conversations", {
  id: uuid("id").primaryKey(),
  title: text("title").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const messages = pgTable(
  "messages",
  {
    id: text("id").primaryKey(),
    conversationId: uuid("conversation_id")
      .notNull()
      .references(() => conversations.id, { onDelete: "cascade" }),
    role: text("role").notNull(),
    // Text and tool-call parts have a variable shape, so they are kept as JSON.
    parts: jsonb("parts").$type<UIMessage["parts"]>().notNull(),
    position: integer("position").notNull(),
  },
  (table) => [index("messages_conversation_idx").on(table.conversationId, table.position)],
);
