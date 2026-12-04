import { StatusCodes } from "http-status-codes";
import { z } from "zod";
import { ServerError } from "@/core/errors";

const serverEnvSchema = z.object({
  NODE_ENV: z
    .enum([`development`, `production`, `test`])
    .default(`development`),
  PORT: z.coerce.number().int().positive().default(3000),
  HOST: z.string().min(1).default(`0.0.0.0`),
  DATABASE_URL: z.string().min(1, `DATABASE_URL is required`),
  ENVIRONMENT: z.literal([`test`, `prod`, `dev`]).default(`dev`),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

function lazy<T>(loader: () => T): () => T {
  let cached: { value: T } | null = null;

  return function getCached(): T {
    if (cached === null) {
      cached = { value: loader() };
    }
    return cached.value;
  };
}

function loadServerEnv(): ServerEnv {
  const parsed = serverEnvSchema.safeParse(process.env);
  if (!parsed.success) {
    const details = parsed.error.issues
      .map(function formatIssue(issue) {
        return `${issue.path.join(`.`)}: ${issue.message}`;
      })
      .join(`\n`);

    throw new ServerError(`Invalid environment variables:\n${details}`, {
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
      code: `INVALID_ENV`,
    });
  }

  return parsed.data;
}

export const getServerEnv = lazy(loadServerEnv);
