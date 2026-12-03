import type { FastifyInstance } from "fastify";
import { handleGetHealth } from "./api/health";
import { handleCreateMessage } from "./api/messages";

export function registerRoutes(app: FastifyInstance): void {
  app.get(`/health`, handleGetHealth);
  app.post(`/messages`, handleCreateMessage);
}
