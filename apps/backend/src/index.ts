import { buildApp } from "@/app";
import { getServerEnv } from "@/core/env";

const app = await buildApp();

const { PORT, HOST } = getServerEnv();
await app.listen({ port: PORT, host: HOST });
