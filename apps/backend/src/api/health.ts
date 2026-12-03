import type { FastifyReply, FastifyRequest } from "fastify";
import { getHealthStatus } from "../services/health";

export function handleGetHealth(
  _request: FastifyRequest,
  reply: FastifyReply,
): FastifyReply {
  const result = getHealthStatus();
  return reply.status(200).send(result);
}
