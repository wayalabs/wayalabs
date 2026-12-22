import type { Metadata } from "next";
import Link from "next/link";
import { CAL_BOOKING_URL } from "@/lib/booking";
import { NewCustomerNote } from "@/components/offers/NewCustomerNote";
import { ArrowRight, ExternalLink } from "lucide-react";
import { caseStudies } from "@/lib/data/case-studies";
import { getDictionary } from "@/i18n/dictionary";
import { getLocale } from "@/i18n/server";
import { localePath } from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";
import { localizeCaseStudy } from "@/i18n/localize-case-study";
import { categoryColors } from "@/lib/data/categories";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getLocale(params);
  const d = getDictionary(locale);
  return pageMetadata(locale, "/case-studies", {
    title: d.caseStudies.meta.title,
    description: `${d.caseStudies.meta.descriptionLead} ${d.common.pricing.sentence}`,
  });
}

export default async function CaseStudiesPage({ params }: Props) {
  const locale = await getLocale(params);
  const d = getDictionary(locale);
  const t = d.caseStudies.list;
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-24 px-6 grid-bg border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)] mb-4">
            {t.eyebrow}
          </p>
          <h1 className="text-5xl font-bold tracking-tight mb-5 max-w-2xl">
            {t.headingStart}{" "}
            <span className="gradient-text">{t.headingAccent}</span>
          </h1>
          <p className="text-lg text-[var(--muted)] max-w-xl leading-relaxed">
            {t.intro}
          </p>
        </div>
      </section>

      {/* Case study list */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 gap-8">
          {caseStudies.map((base) => {
            const study = localizeCaseStudy(base, locale);
            const accent = categoryColors[study.category] ?? "#d7dbe3";
            return (
              <article
                key={study.id}
                className="grid grid-cols-1 lg:grid-cols-3 gap-0 rounded-2xl border border-[var(--border)] bg-[var(--card)] overflow-hidden"
              >
                {/* Left accent + meta */}
                <div
                  className="p-8 flex flex-col justify-between border-r border-[var(--border)]"
                  style={{ borderLeftColor: accent, borderLeftWidth: 3 }}
                >
                  <div>
                    <span
                      className="text-xs font-medium px-2.5 py-1 rounded-full mb-4 inline-block"
                      style={{ color: accent, background: `${accent}18` }}
                    >
                      {study.categoryLabel}
                    </span>
                    <h2 className="text-2xl font-bold mb-1">{study.title}</h2>
                    <p className="text-sm text-[var(--muted)] mb-6">{study.client}</p>
                  </div>
                  <div className="space-y-2">
                    <div className="text-xs text-[var(--muted)]">
                      <span className="font-medium text-[var(--foreground)]">{t.timeline}</span>
                      {study.timeline}
                    </div>
                    {study.url && (
                      <a
                        href={`https://${study.url}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs flex items-center gap-1 hover:opacity-80 transition-opacity"
                        style={{ color: accent }}
                      >
                        {study.url} <ExternalLink size={11} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Middle — summary + impact */}
                <div className="lg:col-span-2 p-8 flex flex-col justify-between">
                  <p className="text-[var(--muted)] leading-relaxed mb-6">{study.summary}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                    {study.impact.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2 text-sm text-[var(--muted)] p-3 rounded-lg bg-[var(--background)] border border-[var(--border)]"
                      >
                        <span className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ background: accent }} />
                        {item}
                      </div>
                    ))}
                  </div>

                  <Link
                    href={localePath(locale, `/case-studies/${study.id}`)}
                    className="text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all w-fit"
                    style={{ color: accent }}
                  >
                    {t.readFull} <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 border-t border-[var(--border)]">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">{t.ctaHeading}</h2>
          <p className="text-[var(--muted)] mb-8">
            {t.ctaBody}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href={CAL_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#f3f4f6] text-[#07080c] hover:bg-[#d7dbe3] font-semibold hover:opacity-90 transition-opacity"
            >
              {d.common.actions.bookCall} <ArrowRight size={16} />
            </Link>
            <Link
              href={localePath(locale, "/offers")}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-[var(--border)] text-sm font-medium hover:bg-[var(--card)] transition-colors"
            >
              {d.common.actions.seeOffers}
            </Link>
          </div>
          <NewCustomerNote locale={locale} centered />
        </div>
      </section>
    </div>
  );
}
