import { NextResponse } from "next/server";
import { localeCopy } from "@/lib/chat/copy";
import {
  fingerprintTranscript,
  handoffSubject,
  parseHandoffPayload,
  rememberSessionHandoff,
  sessionHandoffBlocked,
} from "@/lib/chat/handoff";
import {
  MAX_BODY_CHARS,
  getChatClientIp,
  isAllowedChatOrigin,
  isChatRateLimited,
  isDailyCapReached,
  isJsonContentType,
  logChatEvent,
} from "@/lib/chat/security";
import { summarizeTranscript } from "@/lib/chat/xai";
import { deliverPlainEmail } from "@/lib/contact-delivery";
import { fileLead } from "@/lib/leads/crm";

export const runtime = "nodejs";

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status });
}

export async function POST(request: Request) {
  try {
    if (!isAllowedChatOrigin(request)) {
      logChatEvent({ route: "handoff", status: 403 });
      return json({ error: "Forbidden." }, 403);
    }
    if (!isJsonContentType(request)) {
      logChatEvent({ route: "handoff", status: 415 });
      return json({ error: "Content-Type must be application/json." }, 415);
    }

    const ip = getChatClientIp(request);
    if (isChatRateLimited(ip) || isDailyCapReached()) {
      logChatEvent({ route: "handoff", status: 429 });
      return json({ error: "Too many requests. Please try again later." }, 429);
    }

    const declaredLength = Number(request.headers.get("content-length") ?? "0");
    if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_CHARS) {
      return json({ error: "Request is too large." }, 413);
    }

    const raw = await request.text();
    if (raw.length > MAX_BODY_CHARS) {
      return json({ error: "Request is too large." }, 413);
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return json({ error: "Invalid request." }, 400);
    }

    const result = parseHandoffPayload(parsed);
    if (!result.ok) {
      logChatEvent({ route: "handoff", status: result.status });
      return json({ error: result.error }, result.status);
    }
    if (result.honeypot) {
      logChatEvent({ route: "handoff", status: 200, locale: result.value.language });
      return json({ ok: true, message: localeCopy(result.value.language).handoffOk });
    }

    const lead = result.value;
    const copy = localeCopy(lead.language);
    const fingerprint = fingerprintTranscript(lead.transcript, lead.note);
    if (sessionHandoffBlocked(lead.sessionId, fingerprint)) {
      logChatEvent({ route: "handoff", status: 409, locale: lead.language });
      return json({ error: copy.handoffRepeat }, 409);
    }

    const summary = await summarizeTranscript({
      transcript: lead.transcript || lead.note || "(no transcript)",
      locale: lead.language,
    });

    const company = lead.company.length > 0 ? lead.company : "—";
    const text = [
      `Name: ${lead.name}`,
      `Email: ${lead.email}`,
      `Company: ${company}`,
      `Lead type: ${lead.leadType}`,
      `Language: ${lead.language}`,
      "",
      "Note:",
      lead.note || "—",
      "",
      "Summary:",
      summary,
    ].join("\n");

    const delivery = await deliverPlainEmail({
      replyTo: lead.email,
      subject: handoffSubject(lead.leadType, lead.language, lead.name),
      text,
    });
    if (!delivery.ok) {
      logChatEvent({ route: "handoff", status: delivery.status, locale: lead.language });
      return json({ error: delivery.error }, delivery.status);
    }

    rememberSessionHandoff(lead.sessionId, fingerprint);

    const crm = await fileLead({
      name: lead.name,
      email: lead.email,
      company: lead.company,
      message: [lead.note, summary].filter(Boolean).join("\n\n").slice(0, 3_000),
      intent: lead.leadType === "existing" ? "unsure" : "chatbot",
      source: "chatbot",
    });
    if (crm.ok) {
      console.info("[chat-crm]", { matchedExisting: crm.matchedExisting, leadIdLength: crm.leadId.length });
    } else if (crm.skipped) {
      console.info("[chat-crm]", { skipped: true, reason: crm.reason });
    } else {
      console.error("[chat-crm]", { error: "crm_file_failed" });
    }

    logChatEvent({ route: "handoff", status: 200, locale: lead.language });
    return json({ ok: true, message: copy.handoffOk });
  } catch {
    logChatEvent({ route: "handoff", status: 500 });
    return json({ error: "Unable to submit right now. Please email admin@wayalabs.com." }, 500);
  }
}
