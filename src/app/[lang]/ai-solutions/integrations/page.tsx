import type { Metadata } from "next";
import Link from "next/link";
import { CAL_BOOKING_URL } from "@/lib/booking";
import { NewCustomerNote } from "@/components/offers/NewCustomerNote";
import { getLocale } from "@/i18n/server";
import { getDictionary } from "@/i18n/dictionary";
import { localePath } from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";
import { Plug, CheckCircle, ArrowRight } from "lucide-react";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getLocale(params);
  const dict = getDictionary(locale);
  const t = dict.aiSolutions.integrations;
  return pageMetadata(locale, "/ai-solutions/integrations", {
    title: t.meta.title,
    description: `${t.meta.description} ${dict.common.pricing.sentence}`,
  });
}

export default async function IntegrationsPage({ params }: Props) {
  const locale = await getLocale(params);
  const dict = getDictionary(locale);
  const c = dict.common;
  const t = dict.aiSolutions.integrations;
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-24 px-6 grid-bg border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-[#f3f4f618]">
              <Plug size={22} className="text-[#f3f4f6]" />
            </div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
              {t.badge}
            </span>
          </div>
          <h1 className="text-5xl font-bold tracking-tight mb-5 max-w-3xl">
            {t.headingBefore}{" "}
            <span className="gradient-text">{t.headingHighlight}</span>
          </h1>
          <p className="text-lg text-[var(--muted)] max-w-2xl leading-relaxed mb-10">
            {t.intro}
          </p>
        </div>
      </section>

      {/* Use cases */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)] mb-3">
            {t.useCasesEyebrow}
          </p>
          <h2 className="text-3xl font-bold mb-12">{t.useCasesTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.useCases.map(({ title, description, industry }) => (
              <div key={title} className="p-7 rounded-2xl border border-[var(--border)] bg-[var(--card)]">
                <h3 className="text-lg font-semibold mb-3">{title}</h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed mb-5">{description}</p>
                <span className="text-xs text-[#f3f4f6] border border-[#f3f4f630] rounded-full px-3 py-1">
                  {industry}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities & tech */}
      <section className="py-16 px-6 bg-[var(--card)] border-y border-[var(--border)]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)] mb-3">
                {t.designEyebrow}
              </p>
              <h2 className="text-2xl font-bold mb-6">{t.designTitle}</h2>
              <ul className="space-y-3">
                {t.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2.5 text-sm text-[var(--muted)]">
                    <CheckCircle size={15} className="text-[#f3f4f6] mt-0.5 flex-shrink-0" />
                    {cap}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)] mb-3">
                {t.techEyebrow}
              </p>
              <h2 className="text-2xl font-bold mb-6">{t.techTitle}</h2>
              <ul className="space-y-3">
                {t.architectureAreas.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--muted)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#f3f4f6] mt-1.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">{t.cta.title}</h2>
          <p className="text-[var(--muted)] mb-8">
            {t.cta.body}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href={CAL_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#f3f4f6] text-[#07080c] hover:bg-[#d7dbe3] font-semibold hover:opacity-90 transition-opacity"
            >
              {c.actions.bookCall} <ArrowRight size={16} />
            </Link>
            <Link
              href={localePath(locale, "/offers")}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-[var(--border)] text-sm font-medium hover:bg-[var(--card)] transition-colors"
            >
              {c.actions.seeOffers}
            </Link>
          </div>
          <NewCustomerNote locale={locale} centered />
        </div>
      </section>
    </div>
  );
}
