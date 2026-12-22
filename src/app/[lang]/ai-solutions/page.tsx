import type { Metadata } from "next";
import Link from "next/link";
import { CAL_BOOKING_URL } from "@/lib/booking";
import { NewCustomerNote } from "@/components/offers/NewCustomerNote";
import { getLocale } from "@/i18n/server";
import { getDictionary } from "@/i18n/dictionary";
import { localePath } from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";
import {
  MessageSquare,
  Cpu,
  Plug,
  Globe,
  BarChart3,
  ArrowRight,
} from "lucide-react";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getLocale(params);
  const dict = getDictionary(locale);
  const t = dict.aiSolutions.overview;
  return pageMetadata(locale, "/ai-solutions", {
    title: t.meta.title,
    description: `${t.meta.description} ${dict.common.pricing.sentence}`,
  });
}

const primaryServices = [
  { icon: MessageSquare, slug: "chatbots", accent: "#d7dbe3" },
  { icon: Cpu, slug: "agents", accent: "#c5cad3" },
  { icon: Plug, slug: "integrations", accent: "#f3f4f6" },
];

const additionalIcons = [Globe, BarChart3];

export default async function AISolutionsPage({ params }: Props) {
  const locale = await getLocale(params);
  const dict = getDictionary(locale);
  const c = dict.common;
  const t = dict.aiSolutions.overview;
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-24 px-6 grid-bg border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)] mb-4">
            {t.eyebrow}
          </p>
          <h1 className="text-5xl font-bold tracking-tight mb-5 max-w-3xl">
            {t.headingBefore}{" "}
            <span className="gradient-text">{t.headingHighlight}</span>
          </h1>
          <p className="text-lg text-[var(--muted)] max-w-2xl leading-relaxed">
            {t.intro}
          </p>
        </div>
      </section>

      {/* Primary services */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 gap-8">
            {primaryServices.map(({ icon: Icon, slug, accent }, i) => {
              const { title, tagline, description, outcomes } =
                t.primaryServices[i];
              return (
                <div
                  key={slug}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8 rounded-2xl border border-[var(--border)] bg-[var(--card)]"
                >
                  {/* Left */}
                  <div className="flex flex-col justify-between">
                    <div>
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                        style={{ background: `${accent}18` }}
                      >
                        <Icon size={24} style={{ color: accent }} />
                      </div>
                      <h2 className="text-3xl font-bold mb-2">{title}</h2>
                      <p
                        className="text-sm font-medium mb-4"
                        style={{ color: accent }}
                      >
                        {tagline}
                      </p>
                      <p className="text-[var(--muted)] leading-relaxed">
                        {description}
                      </p>
                    </div>
                    <Link
                      href={localePath(locale, `/ai-solutions/${slug}`)}
                      className="mt-8 inline-flex items-center gap-2 text-sm font-medium hover:gap-3 transition-all"
                      style={{ color: accent }}
                    >
                      {t.learnMorePrefix} {title} <ArrowRight size={14} />
                    </Link>
                  </div>

                  {/* Right — architecture considerations */}
                  <div className="flex flex-col justify-center gap-4">
                    <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)] mb-2">
                      {t.architectureLabel}
                    </p>
                    {outcomes.map((o) => (
                      <div
                        key={o}
                        className="flex items-center gap-3 p-4 rounded-xl border border-[var(--border)] bg-[var(--background)]"
                      >
                        <div
                          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ background: accent }}
                        />
                        <span className="text-sm">{o}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional services */}
      <section className="py-16 px-6 bg-[var(--card)] border-t border-[var(--border)]">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)] mb-8">
            {t.relatedLabel}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.additionalServices.map(({ title, description }, i) => {
              const Icon = additionalIcons[i];
              return (
                <div
                  key={title}
                  className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--background)]"
                >
                  <Icon size={20} className="text-[var(--muted)] mb-4" />
                  <h3 className="text-lg font-semibold mb-2">{title}</h3>
                  <p className="text-sm text-[var(--muted)] leading-relaxed">
                    {description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">{t.cta.title}</h2>
          <p className="text-[var(--muted)] mb-8">{t.cta.body}</p>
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
