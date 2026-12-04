import { randomUUID } from "node:crypto";
import { eq, sql } from "drizzle-orm";
import { StatusCodes } from "http-status-codes";
import { ServerError } from "@/core/errors";
import { db } from "@/db";
import { session, type Message } from "@/models/index";
import type {
  CreateMessageInput,
  CreateSessionInput,
} from "@/services/types";

export type SessionRecord = typeof session.$inferSelect;

export async function createSession(
  input: CreateSessionInput,
): Promise<SessionRecord> {
  const rows = await db
    .insert(session)
    .values({ title: input.title })
    .returning();
  const created = rows.at(0);
  if (created === undefined) {
    throw new ServerError(`Failed to create session`, {
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
      code: `SESSION_CREATE_FAILED`,
    });
  }

  return created;
}

export async function createMessage(
  input: CreateMessageInput,
): Promise<Message> {
  const newMessage: Message = {
    id: randomUUID(),
    role: input.role,
    content: input.content,
    createdAt: new Date().toISOString(),
  };

  const rows = await db
    .update(session)
    .set({
      messages: sql`${session.messages} || ${JSON.stringify([newMessage])}::jsonb`,
    })
    .where(eq(session.id, input.sessionId))
    .returning();

  const updated = rows.at(0);
  if (typeof updated === `undefined`) {
    throw new ServerError(`Session not found`, {
      statusCode: StatusCodes.NOT_FOUND,
      code: `SESSION_NOT_FOUND`,
    });
  }

  return newMessage;
}
