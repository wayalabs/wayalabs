// @vitest-environment node
import { beforeEach, describe, expect, it } from "vitest";
import { POST } from "@/app/api/contact/route";
import { _requestLog } from "@/lib/contact-validation";

function post(body: unknown) {
  return POST(
    new Request("https://wayalabs.com/api/contact", {
      method: "POST",
      headers: { "x-real-ip": "203.0.113.7", "content-type": "application/json" },
      body: JSON.stringify(body),
    }),
  );
}

const valid = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  message: "Need a lead system for my shop.",
  intent: "lead-system",
  locale: "es",
};

describe("POST /api/contact error codes", () => {
  beforeEach(() => _requestLog.clear());

  it.each([
    [{ ...valid, name: "A" }, "invalid_name"],
    [{ ...valid, email: "not-an-email" }, "invalid_email"],
    [{ ...valid, company: "x".repeat(121) }, "company_too_long"],
    [{ ...valid, message: "short" }, "invalid_message"],
    [{ ...valid, intent: "free-money" }, "invalid_intent"],
  ])("returns a stable code the form can localize (%#)", async (payload, code) => {
    const res = await post(payload);
    expect(res.status).toBe(400);
    const data = await res.json();
    expect(data.code).toBe(code);
    expect(typeof data.error).toBe("string");
  });

  it("flags rate limiting with a code", async () => {
    let last: Response | undefined;
    for (let i = 0; i < 6; i += 1) last = await post({ ...valid, name: "A" });
    expect(last?.status).toBe(429);
    expect((await last!.json()).code).toBe("rate_limited");
  });

  it("silently accepts honeypot submissions", async () => {
    const res = await post({ ...valid, website: "http://spam.example" });
    expect(await res.json()).toEqual({ ok: true });
  });
});
