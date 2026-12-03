import { ServerError } from "../core/errors";
import { db } from "../db";
import { messages } from "../models/index";

export type CreateMessageInput = {
  role: `user` | `assistant`;
  content: string;
};

export type MessageRecord = typeof messages.$inferSelect;

export async function createMessage(
  input: CreateMessageInput,
): Promise<MessageRecord> {
  const rows = await db.insert(messages).values(input).returning();
  const created = rows.at(0);
  if (created === undefined) {
    throw new ServerError(`Failed to create message`, {
      statusCode: 500,
      code: `MESSAGE_CREATE_FAILED`,
    });
  }

  return created;
}
