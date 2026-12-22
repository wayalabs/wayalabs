import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CAL_BOOKING_URL } from "@/lib/booking";
import { NewCustomerNote } from "@/components/offers/NewCustomerNote";
import { ArrowLeft, ExternalLink, CheckCircle, ArrowRight } from "lucide-react";
import { caseStudies } from "@/lib/data/case-studies";
import { categoryColors } from "@/lib/data/categories";
import { getDictionary } from "@/i18n/dictionary";
import { getLocale } from "@/i18n/server";
import { localePath, locales } from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";
import { localizeCaseStudy } from "@/i18n/localize-case-study";

interface Props {
  params: Promise<{ lang: string; slug: string }>;
}

export async function generateStaticParams() {
  return locales.flatMap((lang) => caseStudies.map((s) => ({ lang, slug: s.id })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getLocale(params);
  const { slug } = await params;
  const base = caseStudies.find((s) => s.id === slug);
  if (!base) return {};
  const study = localizeCaseStudy(base, locale);
  return pageMetadata(locale, `/case-studies/${study.id}`, {
    title: study.title,
    description: study.summary,
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const locale = await getLocale(params);
  const { slug } = await params;
  const base = caseStudies.find((s) => s.id === slug);
  if (!base) notFound();
  const study = localizeCaseStudy(base, locale);
  const d = getDictionary(locale);
  const t = d.caseStudies.detail;

  const accent = categoryColors[study.category] ?? "#d7dbe3";

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-24 px-6 grid-bg border-b border-[var(--border)]">
        <div className="max-w-4xl mx-auto">
          <Link
            href={localePath(locale, "/case-studies")}
            className="inline-flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors mb-8"
          >
            <ArrowLeft size={14} /> {t.allCaseStudies}
          </Link>

          <span
            className="text-xs font-medium px-2.5 py-1 rounded-full mb-5 inline-block"
            style={{ color: accent, background: `${accent}18` }}
          >
            {study.categoryLabel}
          </span>

          <h1 className="text-5xl font-bold tracking-tight mb-4">{study.title}</h1>
          <p className="text-xl text-[var(--muted)] mb-8 leading-relaxed">{study.summary}</p>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[var(--muted)]">
            <span>
              <span className="font-medium text-[var(--foreground)]">{t.client}</span>
              {study.client}
            </span>
            <span>
              <span className="font-medium text-[var(--foreground)]">{t.timeline}</span>
              {study.timeline}
            </span>
            {study.url && (
              <a
                href={`https://${study.url}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:opacity-80 transition-opacity"
                style={{ color: accent }}
              >
                {study.url} <ExternalLink size={12} />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-1 gap-16">

          {/* Problem */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)] mb-4">
              {t.problem}
            </h2>
            <p className="text-lg leading-relaxed">{study.problem}</p>
          </div>

          {/* Approach */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)] mb-4">
              {t.approach}
            </h2>
            <p className="text-lg leading-relaxed text-[var(--muted)]">{study.approach}</p>
          </div>

          {/* Architecture */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)] mb-6">
              {t.architecture}
            </h2>
            <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--card)]">
              <div
                className="h-0.5 rounded-full mb-6"
                style={{ background: `linear-gradient(90deg, ${accent}, transparent)` }}
              />
              <ul className="space-y-3">
                {study.architecture.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <span
                      className="font-mono text-xs mt-0.5 flex-shrink-0 w-5 text-right"
                      style={{ color: accent }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[var(--muted)]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Impact */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)] mb-6">
              {study.impactHeading || t.outcomes}
            </h2>
            <div className="grid grid-cols-1 gap-3">
              {study.impact.map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-4 rounded-xl border border-[var(--border)] bg-[var(--card)]"
                >
                  <CheckCircle size={16} className="mt-0.5 flex-shrink-0" style={{ color: accent }} />
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Next iteration */}
          {study.nextIteration ? (
            <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--background)]"
              style={{ borderLeftColor: accent, borderLeftWidth: 3 }}
            >
              <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)] mb-3">
                {t.nextIteration}
              </h2>
              <p className="text-[var(--muted)] leading-relaxed">{study.nextIteration}</p>
            </div>
          ) : null}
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
            <Link
              href={localePath(locale, "/case-studies")}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-[var(--border)] text-sm font-medium hover:bg-[var(--card)] transition-colors"
            >
              {t.allCaseStudiesBack}
            </Link>
            {study.demoUrl && (
              <Link
                href={localePath(locale, study.demoUrl)}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-[var(--border)] text-sm font-medium hover:bg-[var(--card)] transition-colors"
              >
                {t.openSample} <ArrowRight size={16} />
              </Link>
            )}
          </div>
          <NewCustomerNote locale={locale} centered />
        </div>
      </section>
    </div>
  );
}
