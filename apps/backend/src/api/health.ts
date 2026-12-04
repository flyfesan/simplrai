import type { FastifyReply, FastifyRequest } from "fastify";
import { StatusCodes } from "http-status-codes";
import { getHealthStatus } from "@/services/health";

export function handleGetHealth(
  _request: FastifyRequest,
  reply: FastifyReply,
): FastifyReply {
  const result = getHealthStatus();
  return reply.status(StatusCodes.OK).send(result);
}
