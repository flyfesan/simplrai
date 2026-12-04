import type { FastifyInstance } from "fastify";
import { handleGetHealth } from "@/api/health";
import { SessionRouter } from "@/api/session";

export async function registerRoutes(app: FastifyInstance): Promise<void> {
  app.get(`/health`, handleGetHealth);
  await app.register(SessionRouter, { prefix: `/session` });
}
