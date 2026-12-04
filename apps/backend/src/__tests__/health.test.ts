import { StatusCodes } from "http-status-codes";
import { describe, expect, it } from "vitest";
import { buildApp } from "@/app";

describe(`GET /health`, function describeHealth() {
  it(`returns status ok`, async function testHealth() {
    console.log(`@@@@@@@@@@tests`);
    const app = await buildApp();
    const response = await app.inject({
      method: `GET`,
      url: `/health`,
    });

    expect(response.statusCode).toBe(StatusCodes.OK);
    expect(response.json()).toEqual({ status: `ok` });

    await app.close();
  });
});
