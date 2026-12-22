import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { NewCustomerNote } from "@/components/offers/NewCustomerNote";
import { localePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { pageMetadata } from "@/i18n/metadata";
import { getLocale } from "@/i18n/server";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getLocale(params);
  return pageMetadata(locale, "/about", getDictionary(locale).about.meta);
}

const workStyles = [
  { url: "urbanstone.co", accent: "#d7dbe3" },
  { url: "queencitysoundboard.com", accent: "#c5cad3" },
  { url: "", accent: "#d7dbe3" },
  { url: "", accent: "#f3f4f6" },
];

export default async function AboutPage({ params }: Props) {
  const locale = await getLocale(params);
  const dict = getDictionary(locale);
  const t = dict.about;
  const work = t.work.items.map((item, i) => ({ ...item, ...workStyles[i] }));
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-24 px-6 grid-bg border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)] mb-4">
              {t.hero.eyebrow}
            </p>
            <h1 className="text-5xl font-bold tracking-tight mb-6">
              {t.hero.titleLead}{" "}
              <span className="gradient-text">{t.hero.titleAccent}</span>
            </h1>
            <p className="text-lg text-[var(--muted)] leading-relaxed">
              {t.hero.body}
            </p>
          </div>

          {/* What we are */}
          <div className="space-y-4">
            {t.hero.facts.map(({ label, value }) => (
              <div key={label} className="p-5 rounded-xl border border-[var(--border)] bg-[var(--card)]">
                <p className="text-xs font-semibold text-[var(--muted)] uppercase tracking-widest mb-1">{label}</p>
                <p className="text-sm leading-relaxed">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)] mb-3">
              {t.values.eyebrow}
            </p>
            <h2 className="text-3xl font-bold">{t.values.title}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {t.values.items.map(({ title, description }) => (
              <div
                key={title}
                className="p-7 rounded-2xl border border-[var(--border)] bg-[var(--card)] relative overflow-hidden"
              >
                <div
                  aria-hidden
                  className="absolute top-0 left-0 w-12 h-0.5"
                  style={{ background: "linear-gradient(90deg, #d7dbe3, transparent)" }}
                />
                <h3 className="text-lg font-semibold mb-3">{title}</h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Selected work */}
      <section className="py-20 px-6 bg-[var(--card)] border-y border-[var(--border)]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)] mb-2">
                {t.work.eyebrow}
              </p>
              <h2 className="text-2xl font-bold">{t.work.title}</h2>
            </div>
            <Link href={localePath(locale, "/case-studies")} className="text-sm text-[#d7dbe3] hover:opacity-80 transition-opacity">
              {t.work.allCases}
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {work.map(({ name, type, url, accent }) => (
              <div
                key={name}
                className="p-5 rounded-xl border border-[var(--border)] bg-[var(--background)] flex flex-col gap-3"
              >
                <div>
                  <p className="font-medium mb-0.5">{name}</p>
                  <p className="text-xs text-[var(--muted)]">{type}</p>
                </div>
                {url && (
                  <a
                    href={`https://${url}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs flex items-center gap-1 hover:opacity-80 transition-opacity mt-auto"
                    style={{ color: accent }}
                  >
                    {url} <ExternalLink size={10} />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stack */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)] mb-2">
              {t.stack.eyebrow}
            </p>
            <h2 className="text-2xl font-bold">{t.stack.title}</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {t.stack.items.map((item) => (
              <span
                key={item}
                className="text-sm border border-[var(--border)] rounded-full px-4 py-1.5 text-[var(--muted)] bg-[var(--card)]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 border-t border-[var(--border)] bg-[var(--card)]">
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
