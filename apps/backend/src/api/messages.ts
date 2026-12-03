import type { FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";
import { createMessage } from "../services/messages";

const createMessageSchema = z.object({
  role: z.enum([`user`, `assistant`]),
  content: z.string().min(1),
});

export async function handleCreateMessage(
  request: FastifyRequest,
  reply: FastifyReply,
): Promise<FastifyReply> {
  const parsed = createMessageSchema.safeParse(request.body);
  if (!parsed.success) {
    return reply.status(400).send({ error: parsed.error.issues });
  }

  const created = await createMessage(parsed.data);
  return reply.status(201).send(created);
}
