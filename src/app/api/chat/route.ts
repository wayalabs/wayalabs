import { NextResponse } from "next/server";
import { localeCopy, type ChatLocale } from "@/lib/chat/copy";
import {
  MAX_BODY_CHARS,
  asksForPricing,
  buildSystemPrompt,
  conversationLooksHostile,
  getChatClientIp,
  isAllowedChatOrigin,
  isChatLocale,
  isChatRateLimited,
  isDailyCapReached,
  isJsonContentType,
  logChatEvent,
  rebuildClientMessages,
  safeModelReply,
  takeSessionTurn,
} from "@/lib/chat/security";
import { chatModelConfigured, completeChat } from "@/lib/chat/xai";

export const runtime = "nodejs";

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status });
}

function fallback(locale: ChatLocale, reply: string) {
  logChatEvent({ route: "chat", status: 200, locale, fallback: true });
  return json({ reply, handoffSuggested: true });
}

export async function POST(request: Request) {
  let locale: ChatLocale = "en";
  try {
    if (!isAllowedChatOrigin(request)) {
      logChatEvent({ route: "chat", status: 403 });
      return json({ error: "Forbidden." }, 403);
    }
    if (!isJsonContentType(request)) {
      logChatEvent({ route: "chat", status: 415 });
      return json({ error: "Content-Type must be application/json." }, 415);
    }

    const declaredLength = Number(request.headers.get("content-length") ?? "0");
    if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_CHARS) {
      logChatEvent({ route: "chat", status: 413 });
      return json({ error: "Request is too large." }, 413);
    }

    const raw = await request.text();
    if (raw.length > MAX_BODY_CHARS) {
      logChatEvent({ route: "chat", status: 413 });
      return json({ error: "Request is too large." }, 413);
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      logChatEvent({ route: "chat", status: 400 });
      return json({ error: "Invalid request." }, 400);
    }
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      logChatEvent({ route: "chat", status: 400 });
      return json({ error: "Invalid request." }, 400);
    }

    const body = parsed as { messages?: unknown; locale?: unknown; sessionId?: unknown };
    locale = isChatLocale(body.locale) ? body.locale : "en";
    const copy = localeCopy(locale);

    const ip = getChatClientIp(request);
    if (isChatRateLimited(ip) || isDailyCapReached()) {
      return fallback(locale, copy.rateLimited);
    }

    const rebuilt = rebuildClientMessages(body.messages);
    if (!rebuilt.ok) {
      logChatEvent({ route: "chat", status: 400, locale });
      return json({ error: "Invalid messages." }, 400);
    }

    const sessionId = typeof body.sessionId === "string" ? body.sessionId : "anonymous";
    if (!takeSessionTurn(sessionId)) {
      return fallback(locale, copy.sessionLimit);
    }

    const lastUser = rebuilt.messages[rebuilt.messages.length - 1]?.content ?? "";
    if (conversationLooksHostile(rebuilt.messages)) {
      logChatEvent({
        route: "chat",
        status: 200,
        locale,
        messageCount: rebuilt.messages.length,
        refused: true,
      });
      return json({ reply: copy.refusal, handoffSuggested: false });
    }
    if (asksForPricing(lastUser)) {
      logChatEvent({
        route: "chat",
        status: 200,
        locale,
        messageCount: rebuilt.messages.length,
        refused: true,
      });
      return json({ reply: copy.pricing, handoffSuggested: true });
    }

    if (!chatModelConfigured()) {
      return fallback(locale, copy.fallback);
    }

    const completion = await completeChat({
      system: buildSystemPrompt(locale),
      messages: rebuilt.messages,
    });
    if (!completion.ok) {
      return fallback(locale, copy.fallback);
    }

    const scrubbed = safeModelReply(completion.text, locale);
    const handoffSuggested =
      /handoff|human|quote|discovery|contact|persona|cotiz|descubr/i.test(lastUser) ||
      rebuilt.messages.length >= 6;
    logChatEvent({
      route: "chat",
      status: 200,
      locale,
      messageCount: rebuilt.messages.length,
      replyChars: scrubbed.reply.length,
    });
    return json({ reply: scrubbed.reply, handoffSuggested });
  } catch {
    return fallback(locale, localeCopy(locale).fallback);
  }
}
