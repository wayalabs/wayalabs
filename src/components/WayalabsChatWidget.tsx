"use client";

import { FormEvent, KeyboardEvent, ReactNode, useEffect, useId, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { MessageCircle, X } from "lucide-react";
import { LOCALE_COOKIE, LOCALE_COOKIE_MAX_AGE, localePath, stripLocale, type Locale } from "@/i18n/config";
import { CAL_BOOKING_URL } from "@/lib/booking";
import { cn } from "@/lib/utils";

type ChatMessage = { role: "user" | "assistant"; content: string };
type LeadType = "new" | "existing";

const SESSION_KEY = "wayalabs-chat-session";
const GREETING_KEY = "wayalabs-chat-greeting";
const OPEN_KEY = "wayalabs-chat-open";
const THREAD_KEY = "wayalabs-chat-thread";
const HANDOFF_KEY = "wayalabs-chat-handoff";

const ui = {
  en: {
    open: "Open Wayalabs chat",
    close: "Close chat",
    title: "Wayalabs",
    greeting: "Always awake",
    dismissGreeting: "Dismiss greeting",
    placeholder: "Ask about services, case studies, or starting a project",
    send: "Send",
    chips: [
      { id: "new", label: "New Project", prompt: "I have a new project and want to understand how Wayalabs works." },
      { id: "cases", label: "Case Studies", prompt: "Tell me about the published Wayalabs case studies." },
      { id: "existing", label: "Existing Client Check-in", prompt: "I am an existing client and need a check-in." },
    ],
    handoffTitle: "Talk with Wayalabs",
    name: "Name",
    email: "Email",
    company: "Company (optional)",
    note: "Note",
    leadNew: "New project",
    leadExisting: "Existing client",
    submit: "Send to Wayalabs",
    sending: "Sending…",
    confirm: "Thanks. Wayalabs received your note and will follow up by email.",
    error: "Unable to send right now. Email admin@wayalabs.com or book a call.",
    book: "Book a discovery call",
    contact: "Contact page",
    language: "Chat language",
  },
  es: {
    open: "Abrir el chat de Wayalabs",
    close: "Cerrar el chat",
    title: "Wayalabs",
    greeting: "Siempre despierto",
    dismissGreeting: "Cerrar saludo",
    placeholder: "Pregunta por servicios, casos de estudio o cómo iniciar un proyecto",
    send: "Enviar",
    chips: [
      { id: "new", label: "Nuevo Proyecto", prompt: "Tengo un proyecto nuevo y quiero entender cómo trabaja Wayalabs." },
      { id: "cases", label: "Casos de Estudio", prompt: "Cuéntame sobre los casos de estudio publicados de Wayalabs." },
      { id: "existing", label: "Cliente Actual", prompt: "Soy cliente actual y necesito un seguimiento." },
    ],
    handoffTitle: "Hablar con Wayalabs",
    name: "Nombre",
    email: "Correo",
    company: "Empresa (opcional)",
    note: "Nota",
    leadNew: "Proyecto nuevo",
    leadExisting: "Cliente actual",
    submit: "Enviar a Wayalabs",
    sending: "Enviando…",
    confirm: "Gracias. Wayalabs recibió tu nota y te responderá por correo.",
    error: "No se pudo enviar ahora. Escribe a admin@wayalabs.com o reserva una llamada.",
    book: "Reservar una llamada de descubrimiento",
    contact: "Página de contacto",
    language: "Idioma del chat",
  },
} as const;

function sessionId(): string {
  const existing = sessionStorage.getItem(SESSION_KEY);
  if (existing) return existing;
  const next = crypto.randomUUID();
  sessionStorage.setItem(SESSION_KEY, next);
  return next;
}

function allowedHref(href: string): boolean {
  if (href.startsWith("/") && !href.startsWith("//")) return true;
  try {
    const url = new URL(href);
    if (url.protocol !== "https:") return false;
    const host = url.hostname.toLowerCase();
    if (host === "wayalabs.com" || host === "www.wayalabs.com") return true;
    return host === "cal.com" && url.pathname.startsWith("/wayalabs");
  } catch {
    return false;
  }
}

function renderInline(text: string, keyPrefix: string) {
  const nodes: ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|https:\/\/[^\s]+)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let index = 0;
  while ((match = pattern.exec(text))) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      nodes.push(<strong key={`${keyPrefix}-b-${index}`}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith("[")) {
      const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (link && allowedHref(link[2])) {
        nodes.push(
          <a
            key={`${keyPrefix}-a-${index}`}
            href={link[2]}
            className="underline underline-offset-2"
            rel={link[2].startsWith("http") ? "noopener noreferrer" : undefined}
          >
            {link[1]}
          </a>,
        );
      } else {
        nodes.push(link?.[1] ?? token);
      }
    } else if (allowedHref(token)) {
      nodes.push(
        <a key={`${keyPrefix}-u-${index}`} href={token} className="underline underline-offset-2" rel="noopener noreferrer">
          {token}
        </a>,
      );
    }
    last = match.index + token.length;
    index += 1;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function SafeMarkdown({ text }: { text: string }) {
  const lines = text.split("\n");
  const blocks: ReactNode[] = [];
  let list: string[] = [];
  const flush = (key: string) => {
    if (list.length === 0) return;
    blocks.push(
      <ul key={key} className="list-disc pl-5 space-y-1">
        {list.map((item, i) => (
          <li key={`${key}-${i}`}>{renderInline(item, `${key}-${i}`)}</li>
        ))}
      </ul>,
    );
    list = [];
  };
  lines.forEach((line, i) => {
    const item = /^\s*[-*]\s+(.*)$/.exec(line);
    if (item) {
      list.push(item[1] ?? "");
      return;
    }
    flush(`ul-${i}`);
    if (line.trim()) blocks.push(<p key={`p-${i}`}>{renderInline(line, `p-${i}`)}</p>);
  });
  flush("ul-end");
  return <div className="space-y-2 text-sm leading-relaxed">{blocks}</div>;
}

function isFinePointer(): boolean {
  return window.matchMedia("(pointer: fine)").matches;
}

function isMobileSheet(): boolean {
  return window.matchMedia("(max-width: 639px)").matches;
}

function syncVisualViewport(panel: HTMLElement | null) {
  if (!panel) return;
  const viewport = window.visualViewport;
  if (!viewport) {
    panel.style.removeProperty("--wl-chat-vvh");
    panel.style.removeProperty("--wl-chat-vv-top");
    return;
  }
  panel.style.setProperty("--wl-chat-vvh", `${Math.round(viewport.height)}px`);
  panel.style.setProperty("--wl-chat-vv-top", `${Math.round(viewport.offsetTop)}px`);
}

export default function WayalabsChatWidget({ locale }: { locale: Locale }) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const listEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const [lang, setLang] = useState<Locale>(locale);
  const [open, setOpen] = useState(false);
  const [greeting, setGreeting] = useState(false);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [handoffOpen, setHandoffOpen] = useState(false);
  const [handoffDone, setHandoffDone] = useState(false);
  const [handoffError, setHandoffError] = useState<string | null>(null);
  const [leadType, setLeadType] = useState<LeadType>("new");
  const [hydrated, setHydrated] = useState(false);
  const t = ui[lang];

  useEffect(() => {
    setLang(locale);
  }, [locale]);

  useEffect(() => {
    if (sessionStorage.getItem(OPEN_KEY) === "1") setOpen(true);
    if (sessionStorage.getItem(HANDOFF_KEY) === "1") setHandoffOpen(true);
    const saved = sessionStorage.getItem(THREAD_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as ChatMessage[];
        if (Array.isArray(parsed)) setMessages(parsed.slice(-8));
      } catch {
        sessionStorage.removeItem(THREAD_KEY);
      }
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    sessionStorage.setItem(OPEN_KEY, open ? "1" : "0");
  }, [hydrated, open]);

  useEffect(() => {
    if (!hydrated) return;
    sessionStorage.setItem(HANDOFF_KEY, handoffOpen ? "1" : "0");
  }, [hydrated, handoffOpen]);

  useEffect(() => {
    if (!hydrated) return;
    sessionStorage.setItem(THREAD_KEY, JSON.stringify(messages.slice(-8)));
  }, [hydrated, messages]);

  useEffect(() => {
    if (sessionStorage.getItem(GREETING_KEY) === "1") return;
    const timer = window.setTimeout(() => setGreeting(true), 3500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    if (isFinePointer()) inputRef.current?.focus();
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const sync = () => syncVisualViewport(panel);
    sync();
    const viewport = window.visualViewport;
    viewport?.addEventListener("resize", sync);
    viewport?.addEventListener("scroll", sync);
    window.addEventListener("resize", sync);
    return () => {
      viewport?.removeEventListener("resize", sync);
      viewport?.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [open]);

  useEffect(() => {
    if (!open || !isMobileSheet()) return;
    const previousOverflow = document.body.style.overflow;
    const previousOverscroll = document.body.style.overscrollBehavior;
    document.body.style.overflow = "hidden";
    document.body.style.overscrollBehavior = "none";
    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.overscrollBehavior = previousOverscroll;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const scroller = listRef.current;
    const frame = window.requestAnimationFrame(() => {
      listEndRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
      if (scroller) scroller.scrollTop = scroller.scrollHeight;
    });
    return () => window.cancelAnimationFrame(frame);
  }, [open, messages, busy, handoffOpen, handoffDone, handoffError]);

  function switchLang(next: Locale) {
    setLang(next);
    document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; samesite=lax`;
    const { path } = stripLocale(pathname);
    router.push(localePath(next, path));
  }

  async function send(text: string) {
    const content = text.trim().slice(0, 1000);
    if (!content || busy) return;
    const nextMessages = [...messages, { role: "user" as const, content }].slice(-8);
    setMessages(nextMessages);
    setDraft("");
    setBusy(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages, locale: lang, sessionId: sessionId() }),
      });
      const data = (await response.json().catch(() => null)) as
        | { reply?: string; handoffSuggested?: boolean }
        | null;
      const reply = data?.reply?.trim() || t.error;
      setMessages((current) => [...current, { role: "assistant" as const, content: reply }].slice(-8));
      if (data?.handoffSuggested) setHandoffOpen(true);
    } catch {
      setMessages((current) => [...current, { role: "assistant" as const, content: t.error }].slice(-8));
      setHandoffOpen(true);
    } finally {
      setBusy(false);
    }
  }

  async function submitHandoff(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setHandoffError(null);
    const form = event.currentTarget;
    const formData = new FormData(form);
    setBusy(true);
    try {
      const response = await fetch("/api/chat/handoff", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(formData.get("name") ?? ""),
          email: String(formData.get("email") ?? ""),
          company: String(formData.get("company") ?? ""),
          note: String(formData.get("note") ?? ""),
          website: String(formData.get("website") ?? ""),
          leadType,
          language: lang,
          sessionId: sessionId(),
          transcript: messages.map((message) => `${message.role}: ${message.content}`).join("\n"),
        }),
      });
      const data = (await response.json().catch(() => null)) as { message?: string; error?: string } | null;
      if (!response.ok) {
        setHandoffError(data?.error || t.error);
        return;
      }
      setHandoffDone(true);
      form.reset();
    } catch {
      setHandoffError(t.error);
    } finally {
      setBusy(false);
    }
  }

  function onComposerKey(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void send(draft);
    }
  }

  const contactHref = lang === "es" ? "/es/contact" : "/contact";

  return (
    <div className="fixed right-[max(0.75rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-[60] flex flex-col items-end gap-3 sm:right-5 sm:bottom-6">
      {greeting && !open && (
        <div className="flex max-w-[min(15rem,calc(100vw-5.5rem))] items-center gap-1 rounded-2xl border border-[var(--border)] bg-[var(--card)] py-1 pl-3 pr-1 text-xs shadow-lg sm:max-w-none sm:gap-2 sm:py-2 sm:pr-3 sm:text-sm">
          <span className="min-w-0 truncate">{t.greeting}</span>
          <button
            type="button"
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center text-[var(--muted)] hover:text-[var(--foreground)] sm:min-h-0 sm:min-w-0 sm:p-0.5"
            aria-label={t.dismissGreeting}
            onClick={() => {
              setGreeting(false);
              sessionStorage.setItem(GREETING_KEY, "1");
            }}
          >
            <X size={14} />
          </button>
        </div>
      )}

      {open && (
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className={cn(
            "flex flex-col overflow-hidden overscroll-contain rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-2xl",
            "fixed left-2 right-2 top-[calc(var(--wl-chat-vv-top,0px)+max(0.5rem,env(safe-area-inset-top)))] h-[calc(var(--wl-chat-vvh,100dvh)-5.5rem-env(safe-area-inset-top)-env(safe-area-inset-bottom))] w-auto",
            "sm:static sm:inset-auto sm:top-auto sm:h-[min(40rem,calc(100dvh-6.5rem))] sm:w-[min(24rem,calc(100vw-2rem))]",
          )}
        >
          <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[var(--border)] px-3 py-2 sm:px-4 sm:py-3">
            <h2 id={titleId} className="text-sm font-semibold tracking-tight">
              {t.title}
            </h2>
            <div className="flex items-center gap-1 sm:gap-2">
              <div className="inline-flex rounded-lg border border-[var(--border)] p-0.5 text-xs font-semibold" aria-label={t.language}>
                {(["en", "es"] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={lang === code}
                    onClick={() => switchLang(code)}
                    className={cn(
                      "inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md px-2 py-1 sm:min-h-0 sm:min-w-0",
                      lang === code ? "bg-[#f3f4f6] text-[#07080c]" : "text-[var(--muted)]",
                    )}
                  >
                    {code.toUpperCase()}
                  </button>
                ))}
              </div>
              <button
                type="button"
                aria-label={t.close}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-[var(--muted)] hover:text-[var(--foreground)] sm:min-h-8 sm:min-w-8"
                onClick={() => {
                  setOpen(false);
                  launcherRef.current?.focus();
                }}
              >
                <X size={16} />
              </button>
            </div>
          </div>

          <div
            ref={listRef}
            className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-3 pb-4"
            aria-live="polite"
          >
            {messages.length === 0 && (
              <div className="flex flex-wrap gap-2">
                {t.chips.map((chip) => (
                  <button
                    key={chip.id}
                    type="button"
                    className="min-h-[44px] rounded-full border border-[var(--border)] px-3 py-2 text-xs text-[var(--muted)] hover:text-[var(--foreground)] sm:min-h-0 sm:py-1.5"
                    onClick={() => {
                      if (chip.id === "existing") setLeadType("existing");
                      if (chip.id === "new") setLeadType("new");
                      void send(chip.prompt);
                    }}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            )}
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={cn(
                  "max-w-[90%] rounded-2xl px-3 py-2",
                  message.role === "user"
                    ? "ml-auto bg-[#f3f4f6] text-[#07080c]"
                    : "bg-[var(--background)] text-[var(--foreground)]",
                )}
              >
                {message.role === "assistant" ? <SafeMarkdown text={message.content} /> : <p className="text-sm">{message.content}</p>}
              </div>
            ))}

          {handoffOpen && (
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--background)] px-3 py-3">
              {handoffDone ? (
                <p role="status" className="text-sm">
                  {t.confirm}
                </p>
              ) : (
                <form onSubmit={submitHandoff} className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">{t.handoffTitle}</p>
                  <div className="flex gap-2 text-xs">
                    <button type="button" className={cn("min-h-[44px] rounded-md px-3 py-2 sm:min-h-0 sm:px-2 sm:py-1", leadType === "new" && "bg-[#f3f4f6] text-[#07080c]")} onClick={() => setLeadType("new")}>
                      {t.leadNew}
                    </button>
                    <button type="button" className={cn("min-h-[44px] rounded-md px-3 py-2 sm:min-h-0 sm:px-2 sm:py-1", leadType === "existing" && "bg-[#f3f4f6] text-[#07080c]")} onClick={() => setLeadType("existing")}>
                      {t.leadExisting}
                    </button>
                  </div>
                  <input name="name" required minLength={2} maxLength={100} placeholder={t.name} className="min-h-[44px] w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-base sm:min-h-0 sm:text-sm" />
                  <input name="email" type="email" required maxLength={200} placeholder={t.email} className="min-h-[44px] w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-base sm:min-h-0 sm:text-sm" />
                  <input name="company" maxLength={120} placeholder={t.company} className="min-h-[44px] w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-base sm:min-h-0 sm:text-sm" />
                  <textarea name="note" maxLength={1000} rows={2} placeholder={t.note} className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-base sm:text-sm" />
                  <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
                  {handoffError && <p className="text-xs text-red-300">{handoffError}</p>}
                  <button type="submit" disabled={busy} className="min-h-[44px] w-full rounded-xl bg-[#f3f4f6] px-3 py-2 text-sm font-medium text-[#07080c] disabled:opacity-60 sm:min-h-0">
                    {busy ? t.sending : t.submit}
                  </button>
                </form>
              )}
              <p className="mt-2 text-xs text-[var(--muted)]">
                <a href={contactHref} className="underline underline-offset-2">
                  {t.contact}
                </a>
                {" · "}
                <a href={CAL_BOOKING_URL} className="underline underline-offset-2" rel="noopener noreferrer">
                  {t.book}
                </a>
              </p>
            </div>
          )}
            <div ref={listEndRef} aria-hidden="true" className="h-px w-full shrink-0" />
          </div>

          <form
            className="shrink-0 border-t border-[var(--border)] p-3"
            onSubmit={(event) => {
              event.preventDefault();
              void send(draft);
            }}
          >
            <label className="sr-only" htmlFor="wayalabs-chat-input">
              {t.placeholder}
            </label>
            <textarea
              id="wayalabs-chat-input"
              ref={inputRef}
              value={draft}
              maxLength={1000}
              rows={2}
              placeholder={t.placeholder}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={onComposerKey}
              className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-base focus:outline-none focus:border-[#d7dbe3] sm:text-sm"
            />
            <button
              type="submit"
              disabled={busy || draft.trim().length === 0}
              className="mt-2 min-h-[44px] w-full rounded-xl bg-[#f3f4f6] px-3 py-2 text-sm font-medium text-[#07080c] disabled:opacity-60 sm:min-h-0"
            >
              {t.send}
            </button>
          </form>
        </div>
      )}

      <button
        ref={launcherRef}
        type="button"
        aria-label={open ? t.close : t.open}
        aria-expanded={open}
        onClick={() => {
          setOpen((value) => !value);
          setGreeting(false);
        }}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f3f4f6] text-[#07080c] shadow-lg"
      >
        {open ? <X size={18} /> : <MessageCircle size={18} />}
      </button>
    </div>
  );
}
