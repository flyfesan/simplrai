import Fastify from "fastify";
import { z } from "zod";
import { getServerEnv } from "./core/env";
import { db } from "./db";
import { messages } from "./models/index";

const app = Fastify({ logger: true });

app.get(`/health`, function getHealth() {
  return { status: `ok` };
});

const createMessageSchema = z.object({
  role: z.enum([`user`, `assistant`]),
  content: z.string().min(1),
});

app.post(`/messages`, async function createMessage(request, reply) {
  const parsed = createMessageSchema.safeParse(request.body);
  if (!parsed.success) {
    return reply.status(400).send({ error: parsed.error.issues });
  }

  const [created] = await db.insert(messages).values(parsed.data).returning();
  return reply.status(201).send(created);
});

const { PORT } = getServerEnv();
await app.listen({ port: PORT, host: `0.0.0.0` });
