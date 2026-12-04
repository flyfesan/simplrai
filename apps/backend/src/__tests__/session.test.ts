import { StatusCodes } from "http-status-codes";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { buildApp } from "@/app";
import { createSession, type SessionRecord } from "@/services/session";

vi.mock(`@/services/session`, function mockSessionService() {
  return {
    createSession: vi.fn(),
  };
});

describe(`POST /session`, function describeSession() {
  beforeEach(function resetMocks() {
    vi.clearAllMocks();
  });

  it(`returns 400 when title is empty`, async function testInvalidTitle() {
    const app = await buildApp();
    const response = await app.inject({
      method: `POST`,
      url: `/session`,
      payload: { title: `` },
    });

    expect(response.statusCode).toBe(StatusCodes.BAD_REQUEST);
    await app.close();
  });

  it(`creates a session and returns 201`, async function testCreateSession() {
    const mockSession: SessionRecord = {
      id: `11111111-1111-1111-1111-111111111111`,
      title: `New chat`,
      messages: [],
      createdAt: new Date(`2026-01-01T00:00:00.000Z`),
    };
    vi.mocked(createSession).mockResolvedValue(mockSession);

    const app = await buildApp();
    const response = await app.inject({
      method: `POST`,
      url: `/session`,
      payload: { title: `New chat` },
    });

    expect(response.statusCode).toBe(StatusCodes.CREATED);
    expect(response.json()).toEqual({
      id: mockSession.id,
      title: `New chat`,
      messages: [],
      createdAt: `2026-01-01T00:00:00.000Z`,
    });
    expect(createSession).toHaveBeenCalledWith({ title: `New chat` });

    await app.close();
  });
});
