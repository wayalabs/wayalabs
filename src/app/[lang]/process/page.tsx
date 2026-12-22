import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NewCustomerNote } from "@/components/offers/NewCustomerNote";
import { localePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { pageMetadata } from "@/i18n/metadata";
import { getLocale } from "@/i18n/server";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getLocale(params);
  return pageMetadata(locale, "/process", getDictionary(locale).process.meta);
}

const phaseStyles = [
  { number: "01", accent: "#d7dbe3" },
  { number: "02", accent: "#c5cad3" },
  { number: "03", accent: "#f3f4f6" },
  { number: "04", accent: "#d7dbe3" },
];

export default async function ProcessPage({ params }: Props) {
  const locale = await getLocale(params);
  const dict = getDictionary(locale);
  const t = dict.process;
  const phases = t.phases.map((phase, i) => ({ ...phase, ...phaseStyles[i] }));

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-24 px-6 grid-bg border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)] mb-4">
            {t.hero.eyebrow}
          </p>
          <h1 className="text-5xl font-bold tracking-tight mb-5 max-w-3xl">
            {t.hero.titleLead}{" "}
            <span className="gradient-text">{t.hero.titleAccent}</span>
          </h1>
          <p className="text-lg text-[var(--muted)] max-w-2xl leading-relaxed">{t.hero.body}</p>
        </div>
      </section>

      {/* Phases */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 gap-6">
            {phases.map(({ number, title, duration, accent, description, activities, deliverable }) => (
              <div
                key={number}
                className="grid grid-cols-1 lg:grid-cols-12 gap-0 rounded-2xl border border-[var(--border)] bg-[var(--card)] overflow-hidden"
              >
                {/* Left — phase metadata */}
                <div
                  className="lg:col-span-3 p-8 flex flex-col justify-between border-r border-[var(--border)]"
                  style={{ borderTopColor: accent, borderTopWidth: 3 }}
                >
                  <div>
                    <div
                      className="text-5xl font-bold mb-3"
                      style={{
                        background: `linear-gradient(135deg, ${accent}, ${accent}50)`,
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      {number}
                    </div>
                    <h2 className="text-2xl font-bold mb-2">{title}</h2>
                    <span className="text-xs border border-[var(--border)] rounded-full px-2.5 py-1 text-[var(--muted)]">
                      {duration}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--muted)] leading-relaxed mt-6 hidden lg:block">
                    {description}
                  </p>
                </div>

                {/* Right — activities + deliverable */}
                <div className="lg:col-span-9 p-8">
                  <p className="text-[var(--muted)] leading-relaxed mb-8 lg:hidden">{description}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                    {activities.map((activity, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-3 text-sm p-3 rounded-lg bg-[var(--background)] border border-[var(--border)]"
                      >
                        <span
                          className="font-mono text-xs mt-0.5 flex-shrink-0"
                          style={{ color: accent }}
                        >
                          ↳
                        </span>
                        <span className="text-[var(--muted)]">{activity}</span>
                      </div>
                    ))}
                  </div>

                  <div
                    className="p-4 rounded-xl border text-sm"
                    style={{ borderColor: `${accent}40`, background: `${accent}08` }}
                  >
                    <span className="font-semibold mr-2" style={{ color: accent }}>
                      {t.deliverableLabel}
                    </span>
                    <span className="text-[var(--muted)]">{deliverable}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="py-20 px-6 bg-[var(--card)] border-t border-[var(--border)]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)] mb-3">
              {t.principles.eyebrow}
            </p>
            <h2 className="text-3xl font-bold">{t.principles.title}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.principles.items.map(({ title, description }) => (
              <div key={title} className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--background)]">
                <div className="w-1.5 h-1.5 rounded-full bg-[#d7dbe3] mb-4" />
                <h3 className="font-semibold mb-2">{title}</h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">{description}</p>
              </div>
            ))}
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
              href={localePath(locale, "/contact")}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#f3f4f6] text-[#07080c] hover:bg-[#d7dbe3] font-semibold hover:opacity-90 transition-opacity"
            >
              {t.cta.book} <ArrowRight size={16} />
            </Link>
            <Link
              href={localePath(locale, "/offers")}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-[var(--border)] text-sm font-medium hover:bg-[var(--card)] transition-colors"
            >
              {dict.common.actions.seeOffers}
            </Link>
          </div>
          <NewCustomerNote locale={locale} centered />
        </div>
      </section>
    </div>
  );
}
