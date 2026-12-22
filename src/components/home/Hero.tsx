import { ArrowRight, ChevronRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { CAL_BOOKING_URL } from "@/lib/booking";
import { NewCustomerNote } from "@/components/offers/NewCustomerNote";
import HeroMark from "@/components/home/HeroMark";
import { localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";

export default function Hero({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).home.hero;
  return (
    <section className="relative min-h-[90vh] flex items-center grid-bg overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6 py-24">
        <HeroMark />
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--card)] text-xs text-[var(--muted)] mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-[#f3f4f6] animate-pulse" />
          {t.badge}
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-6 max-w-4xl">
          {t.titleLead}{" "}
          <span className="gradient-text">{t.titleAccent}</span>
        </h1>

        <p className="text-lg sm:text-xl text-[var(--muted)] max-w-2xl mb-10 leading-relaxed">
          {t.body}
        </p>

        <div className="flex flex-wrap gap-4">
          <ButtonLink
            href={CAL_BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="md"
          >
            {t.primaryCta}
            <ArrowRight size={16} />
          </ButtonLink>
          <ButtonLink href={localePath(locale, "/offers")} variant="secondary" size="md">
            {t.secondaryCta}
            <ChevronRight size={16} />
          </ButtonLink>
        </div>
        <NewCustomerNote locale={locale} />

        <div className="mt-16 flex flex-wrap items-center gap-8">
          <span className="text-xs text-[var(--muted)] uppercase tracking-widest">
            {t.proofLabel}
          </span>
          {["Urban Stone Collective", "Queen City Soundboard"].map((name) => (
            <span
              key={name}
              className="text-xs text-[var(--muted)] border border-[var(--border)] rounded-full px-3 py-1"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
