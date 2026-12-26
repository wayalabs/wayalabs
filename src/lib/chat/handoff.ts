import { isValidEmail, sanitize } from "@/lib/contact-validation";
import { isChatLocale, sanitizeChatText, type ChatMessage } from "@/lib/chat/security";
import type { ChatLocale } from "@/lib/chat/copy";

export type LeadType = "new" | "existing";

export type HandoffInput = {
  name: string;
  email: string;
  company: string;
  leadType: LeadType;
  note: string;
  language: ChatLocale;
  transcript: string;
  sessionId: string;
  website: string;
};

export type HandoffParse =
  | { ok: true; value: HandoffInput; honeypot: boolean }
  | { ok: false; error: string; status: number };

const SESSION_HANDOFFS = new Map<string, { fingerprint: string; at: number }>();

export const _handoffSessions = SESSION_HANDOFFS;

function asText(value: unknown): string {
  return typeof value === "string" ? value : "";
}

export function transcriptFromMessages(messages: ChatMessage[]): string {
  return messages
    .map((message) => `${message.role}: ${message.content}`)
    .join("\n")
    .slice(0, 4_000);
}

export function fingerprintTranscript(transcript: string, note: string): string {
  return `${transcript.trim()}::${note.trim()}`.slice(0, 4_500);
}

export function meaningfulNewContent(previous: string, next: string): boolean {
  if (!previous) return true;
  if (next === previous) return false;
  const extra = next.length - previous.length;
  return extra >= 40 || next !== previous && Math.abs(next.length - previous.length) >= 24;
}

export function parseHandoffPayload(raw: unknown): HandoffParse {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { ok: false, error: "Invalid request.", status: 400 };
  }
  const body = raw as Record<string, unknown>;
  const website = asText(body.website);
  const name = sanitize(sanitizeChatText(asText(body.name), 100));
  const email = sanitize(asText(body.email)).toLowerCase();
  const company = sanitize(sanitizeChatText(asText(body.company), 120));
  const note = sanitizeChatText(asText(body.note), 1_000);
  const leadType = asText(body.leadType);
  const language = asText(body.language) || asText(body.locale);
  const sessionId = sanitizeChatText(asText(body.sessionId), 80);
  const transcript = sanitizeChatText(asText(body.transcript), 4_000);

  if (website.trim().length > 0) {
    return {
      ok: true,
      honeypot: true,
      value: {
        name,
        email,
        company,
        leadType: leadType === "existing" ? "existing" : "new",
        note,
        language: isChatLocale(language) ? language : "en",
        transcript,
        sessionId,
        website,
      },
    };
  }

  if (name.length < 2 || name.length > 100) {
    return { ok: false, error: "Please enter a valid name.", status: 400 };
  }
  if (!isValidEmail(email) || email.length > 200) {
    return { ok: false, error: "Please enter a valid email address.", status: 400 };
  }
  if (company.length > 120) {
    return { ok: false, error: "Company name is too long.", status: 400 };
  }
  if (leadType !== "new" && leadType !== "existing") {
    return { ok: false, error: "Invalid lead type.", status: 400 };
  }
  if (!isChatLocale(language)) {
    return { ok: false, error: "Invalid language.", status: 400 };
  }
  if (note.length > 0 && note.length < 2) {
    return { ok: false, error: "Please add a short note.", status: 400 };
  }

  return {
    ok: true,
    honeypot: false,
    value: {
      name,
      email,
      company,
      leadType,
      note,
      language,
      transcript,
      sessionId: sessionId || "anonymous",
      website,
    },
  };
}

export function sessionHandoffBlocked(sessionId: string, fingerprint: string): boolean {
  const previous = SESSION_HANDOFFS.get(sessionId);
  if (!previous) return false;
  return !meaningfulNewContent(previous.fingerprint, fingerprint);
}

export function rememberSessionHandoff(sessionId: string, fingerprint: string): void {
  SESSION_HANDOFFS.set(sessionId, { fingerprint, at: Date.now() });
}

export function handoffSubject(leadType: LeadType, language: ChatLocale, name: string): string {
  const safeName = name.replace(/[\r\n]+/g, " ").slice(0, 100);
  return `Wayalabs chat handoff (${leadType}, ${language}): ${safeName}`;
}
