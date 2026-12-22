import type { Metadata } from "next";
import { Mail, CalendarDays, MessageSquare } from "lucide-react";
import ContactForm from "@/components/contact/ContactForm";
import { CAL_BOOKING_URL } from "@/lib/booking";
import { NewCustomerNote } from "@/components/offers/NewCustomerNote";
import { localePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { pageMetadata } from "@/i18n/metadata";
import { getLocale } from "@/i18n/server";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getLocale(params);
  return pageMetadata(locale, "/contact", getDictionary(locale).contact.meta);
}

const trustIcons = [CalendarDays, MessageSquare, Mail];

export default async function ContactPage({ params }: Props) {
  const locale = await getLocale(params);
  const t = getDictionary(locale).contact;
  const trustSignals = t.trust.map((label, i) => ({ icon: trustIcons[i], label }));
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-24 px-6 grid-bg border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)] mb-4">
            {t.hero.eyebrow}
          </p>
          <h1 className="text-5xl font-bold tracking-tight mb-5 max-w-2xl">
            {t.hero.titleLead}{" "}
            <span className="gradient-text">{t.hero.titleAccent}</span>
          </h1>
          <p className="text-lg text-[var(--muted)] max-w-xl leading-relaxed">
            {t.hero.body}
          </p>
          <NewCustomerNote locale={locale} />
        </div>
      </section>

      {/* Main grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12">

          {/* Left sidebar */}
          <div className="lg:col-span-2 space-y-8">
            {/* Trust signals */}
            <div className="space-y-4">
              {trustSignals.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-3 text-sm text-[var(--muted)]">
                  <div className="w-8 h-8 rounded-lg bg-[#d7dbe318] flex items-center justify-center flex-shrink-0">
                    <Icon size={15} className="text-[#d7dbe3]" />
                  </div>
                  {label}
                </div>
              ))}
            </div>

            <div className="border-t border-[var(--border)]" />

            {/* Direct email */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)] mb-3">
                {t.email.heading}
              </p>
              <a
                href="mailto:admin@wayalabs.com"
                className="text-[#d7dbe3] hover:opacity-80 transition-opacity text-sm"
              >
                admin@wayalabs.com
              </a>
            </div>

            <div className="border-t border-[var(--border)]" />

            {/* Calendar embed placeholder */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)] mb-3">
                {t.booking.heading}
              </p>
              <a
                href={CAL_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[var(--border)] text-sm hover:bg-[var(--card)] transition-colors"
              >
                <CalendarDays size={15} />
                {t.booking.open}
              </a>
              <p className="text-xs text-[var(--muted)] mt-2">
                {t.booking.before}{" "}
                <a href={localePath(locale, "/offers")} className="underline underline-offset-4 hover:text-[var(--foreground)]">
                  {t.booking.link}
                </a>
                {t.booking.after}
              </p>
            </div>

          </div>

          {/* Right — form */}
          <div className="lg:col-span-3 p-8 rounded-2xl border border-[var(--border)] bg-[var(--card)]">
            <h2 className="text-xl font-semibold mb-6">{t.form.heading}</h2>
            <ContactForm locale={locale} t={t.form} />
          </div>
        </div>
      </section>
    </div>
  );
}
