import Fastify, { type FastifyInstance } from "fastify";
import { registerRoutes } from "@/router";

export async function buildApp(): Promise<FastifyInstance> {
  const app = Fastify({ logger: true });
  await registerRoutes(app);
  return app;
}
