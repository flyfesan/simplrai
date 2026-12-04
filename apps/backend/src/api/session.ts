import type {
  FastifyInstance,
  FastifyPluginOptions,
  FastifyReply,
  FastifyRequest,
} from "fastify";
import { StatusCodes } from "http-status-codes";
import { createSession } from "@/services/session";
import { CreateSessionSchema } from "@/services/types";

export async function handleCreateSession(
  request: FastifyRequest,
  reply: FastifyReply,
): Promise<FastifyReply> {
  const parsed = CreateSessionSchema.safeParse(request.body);
  if (!parsed.success) {
    return reply
      .status(StatusCodes.BAD_REQUEST)
      .send({ error: parsed.error.issues });
  }

  const created = await createSession(parsed.data);
  return reply.status(StatusCodes.CREATED).send(created);
}

export function SessionRouter(
  app: FastifyInstance,
  _opts: FastifyPluginOptions,
  done: () => void,
): void {
  app.post(`/`, handleCreateSession);
  done();
}
