// @vitest-environment node
import { beforeEach, describe, expect, it } from "vitest";
import { POST } from "@/app/api/chat/handoff/route";
import { _handoffSessions } from "@/lib/chat/handoff";
import { _chatRateLog, _dailyCap } from "@/lib/chat/security";

function post(body: unknown) {
  return POST(
    new Request("https://wayalabs.com/api/chat/handoff", {
      method: "POST",
      headers: {
        origin: "https://wayalabs.com",
        "content-type": "application/json",
        "x-real-ip": "203.0.113.41",
      },
      body: JSON.stringify(body),
    }),
  );
}

const valid = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  company: "Analytical Engines",
  leadType: "new",
  note: "Need a lead system for a local shop.",
  language: "en",
  sessionId: "handoff-1",
  transcript: "user: I need a lead system",
};

describe("POST /api/chat/handoff", () => {
  beforeEach(() => {
    _chatRateLog.clear();
    _handoffSessions.clear();
    _dailyCap.day = "";
    _dailyCap.count = 0;
  });

  it("rejects invalid name, email, and lead type", async () => {
    expect((await post({ ...valid, name: "A" })).status).toBe(400);
    expect((await post({ ...valid, email: "not-an-email" })).status).toBe(400);
    expect((await post({ ...valid, leadType: "partner" })).status).toBe(400);
    expect((await post({ ...valid, language: "fr" })).status).toBe(400);
  });

  it("silently accepts honeypot submissions", async () => {
    const res = await post({ ...valid, website: "https://spam.example" });
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ ok: true });
  });
});
