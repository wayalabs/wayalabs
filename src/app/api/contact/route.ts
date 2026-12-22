import { NextResponse } from "next/server";
import { deliverInquiry } from "@/lib/contact-delivery";
import type { ContactErrorCode } from "@/lib/contact-validation";
import {
  getClientIp,
  isRateLimited,
  isContactIntent,
  isValidEmail,
  sanitize,
} from "@/lib/contact-validation";
import { fileLead } from "@/lib/leads/crm";

type ContactPayload = {
  locale?: unknown;
  name: string;
  email: string;
  company?: string;
  message: string;
  intent?: unknown;
  website?: string;
};

const MAX_BODY_CHARS = 8_000;

function asText(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function fail(error: string, code: ContactErrorCode, status: number) {
  return NextResponse.json({ error, code }, { status });
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    if (isRateLimited(ip)) {
      return fail("Too many requests. Please try again in a minute.", "rate_limited", 429);
    }

    const declaredLength = Number(request.headers.get("content-length") ?? "0");
    if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_CHARS) {
      return fail("Request is too large.", "too_large", 413);
    }

    const raw = await request.text();
    if (raw.length > MAX_BODY_CHARS) {
      return fail("Request is too large.", "too_large", 413);
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return fail("Invalid request.", "invalid_request", 400);
    }
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      return fail("Invalid request.", "invalid_request", 400);
    }
    const body = parsed as Partial<ContactPayload>;

    // Honeypot: bots often fill hidden fields.
    const website = asText(body.website);
    if (website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const name = sanitize(asText(body.name));
    const email = sanitize(asText(body.email)).toLowerCase();
    const company = sanitize(asText(body.company));
    const message = sanitize(asText(body.message));
    const intent = asText(body.intent) || "unsure";

    if (name.length < 2 || name.length > 100) {
      return fail("Please enter a valid name.", "invalid_name", 400);
    }

    if (!isValidEmail(email) || email.length > 200) {
      return fail("Please enter a valid email address.", "invalid_email", 400);
    }

    if (company.length > 120) {
      return fail("Company name is too long.", "company_too_long", 400);
    }

    if (message.length < 10 || message.length > 3000) {
      return fail(
        "Please include a short project description (10-3000 chars).",
        "invalid_message",
        400,
      );
    }

    if (!isContactIntent(intent)) {
      return fail("Invalid project intent.", "invalid_intent", 400);
    }

    // Volume only. The message, name, and address go to email, not logs.
    console.info("[contact-inquiry]", {
      receivedAt: new Date().toISOString(),
      nameLength: name.length,
      emailDomain: email.split("@")[1] ?? "unknown",
      hasCompany: company.length > 0,
      intent,
      messageLength: message.length,
    });

    const locale = asText(body.locale) === "es" ? "es" : "en";
    const inquiry = { name, email, company, message, intent, locale };
    const delivery = await deliverInquiry(inquiry);
    if (!delivery.ok) {
      return fail(delivery.error, delivery.code, delivery.status);
    }

    // Email first, then CRM. CRM failure is logged; the operator already has the mail.
    const crm = await fileLead(inquiry);
    if (crm.ok) {
      console.info("[contact-crm]", {
        matchedExisting: crm.matchedExisting,
        leadIdLength: crm.leadId.length,
      });
    } else if (crm.skipped) {
      console.info("[contact-crm]", { skipped: true, reason: crm.reason });
    } else {
      console.error("[contact-crm]", { error: "crm_file_failed" });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return fail("Unable to submit right now. Please email admin@wayalabs.com.", "server_error", 500);
  }
}