import Fastify from "fastify";
import { getServerEnv } from "./core/env";
import { registerRoutes } from "./router";

const app = Fastify({ logger: true });

registerRoutes(app);

const { PORT, HOST } = getServerEnv();
await app.listen({ port: PORT, host: HOST });
