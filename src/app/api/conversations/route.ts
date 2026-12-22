import { connection } from "next/server";
import { listConversations } from "@/db/conversations.ts";

export async function GET() {
  await connection(); // always read the database at request time
  return Response.json(await listConversations());
}
