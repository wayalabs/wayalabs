"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { CAL_BOOKING_URL } from "@/lib/booking";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";

type Intent =
  | "discovery"
  | "lead-system"
  | "platform"
  | "chatbot"
  | "agentic"
  | "unsure";

const intentOrder: Intent[] = ["discovery", "lead-system", "platform", "chatbot", "agentic", "unsure"];

type Props = { locale: Locale; t: Dictionary["contact"]["form"] };

export default function ContactForm({ locale, t }: Props) {
  const [intent, setIntent] = useState<Intent | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      company: String(formData.get("company") ?? ""),
      message: String(formData.get("message") ?? ""),
      website: String(formData.get("website") ?? ""),
      intent: intent ?? "unsure",
      locale,
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { code?: string } | null;
        const known = data?.code !== undefined && data.code in t.errors;
        throw new Error(known ? t.errors[data!.code as keyof typeof t.errors] : t.errors.generic);
      }

      setSubmitted(true);
      form.reset();
      setIntent(null);
    } catch (submitError) {
      const message = submitError instanceof Error ? submitError.message : t.errors.generic;
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div role="status" aria-live="polite" className="text-center py-12">
        <div className="w-14 h-14 rounded-full bg-[#d7dbe318] flex items-center justify-center mx-auto mb-5">
          <CheckCircle size={28} className="text-[#d7dbe3]" />
        </div>
        <h3 className="text-2xl font-bold mb-3">{t.successTitle}</h3>
        <p className="text-[var(--muted)] mb-6">{t.successBody}</p>
        <ButtonLink
          href={CAL_BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          size="sm"
          variant="secondary"
        >
          {t.successCta}
          <ArrowRight size={14} />
        </ButtonLink>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <input
        type="text"
        name="website"
        autoComplete="off"
        tabIndex={-1}
        className="hidden"
        aria-label={t.honeypotLabel}
        aria-hidden
      />

      {/* Intent selector */}
      <div>
        <label className="block text-sm font-medium mb-3">
          {t.intentLabel}
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {intentOrder.map((value) => {
            const { label, description } = t.intents[value];
            return (
            <button
              key={value}
              type="button"
              onClick={() => setIntent(value)}
              className={`p-3 rounded-xl border text-left text-sm transition-all ${
                intent === value
                  ? "border-[#d7dbe3] bg-[#d7dbe318] text-[var(--foreground)]"
                  : "border-[var(--border)] bg-[var(--background)] text-[var(--muted)] hover:border-[#d7dbe360]"
              }`}
            >
              <div className="font-medium">{label}</div>
              <div className="text-xs opacity-70 mt-0.5">{description}</div>
            </button>
            );
          })}
        </div>
      </div>

      {/* Name + email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1.5">
            {t.name} <span className="text-[var(--muted)]">*</span>
          </label>
          <Input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder={t.namePlaceholder}
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1.5">
            {t.email} <span className="text-[var(--muted)]">*</span>
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={t.emailPlaceholder}
          />
        </div>
      </div>

      {/* Company */}
      <div>
        <label htmlFor="company" className="block text-sm font-medium mb-1.5">
          {t.company}
        </label>
        <Input
          id="company"
          name="company"
          type="text"
          autoComplete="organization"
          placeholder={t.companyPlaceholder}
        />
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium mb-1.5">
          {t.message} <span className="text-[var(--muted)]">*</span>
        </label>
        <Textarea
          id="message"
          name="message"
          required
          rows={4}
          placeholder={t.messagePlaceholder}
        />
        <p className="text-xs text-[var(--muted)] mt-1.5">{t.pricingHint}</p>
      </div>

      <Button
        type="submit"
        disabled={loading}
        size="lg"
        className="w-full"
      >
        {loading ? t.sending : <>{t.submit} <ArrowRight size={16} /></>}
      </Button>

      {error && (
        <p role="alert" aria-live="assertive" className="text-sm text-center text-[#ff7e7e]">
          {error}
        </p>
      )}

      <p className="text-xs text-center text-[var(--muted)]">
        {t.footnote}
      </p>
    </form>
  );
}
