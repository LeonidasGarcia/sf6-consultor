import type { NextRequest } from "next/server";
import { connection } from "next/server";
import { z } from "zod";
import { deleteConversation, loadMessages } from "@/db/conversations.ts";

const idSchema = z.uuid();

export async function GET(_request: NextRequest, ctx: RouteContext<"/api/conversations/[id]">) {
  await connection();
  const id = idSchema.safeParse((await ctx.params).id);
  if (!id.success) return Response.json({ error: "invalid id" }, { status: 400 });
  return Response.json(await loadMessages(id.data));
}

export async function DELETE(_request: NextRequest, ctx: RouteContext<"/api/conversations/[id]">) {
  const id = idSchema.safeParse((await ctx.params).id);
  if (!id.success) return Response.json({ error: "invalid id" }, { status: 400 });
  await deleteConversation(id.data);
  return new Response(null, { status: 204 });
}
