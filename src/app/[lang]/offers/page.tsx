import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CAL_BOOKING_URL } from "@/lib/booking";
import { SITE_ORIGIN, serializeJsonLd } from "@/lib/seo";
import { localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { pageMetadata } from "@/i18n/metadata";
import { getLocale } from "@/i18n/server";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getLocale(params);
  const { meta } = getDictionary(locale).offers;
  return pageMetadata(locale, "/offers", meta);
}

const seller = {
  "@type": "Organization",
  name: "Wayalabs",
  url: SITE_ORIGIN,
};

function offerJsonLd(locale: Locale) {
  const t = getDictionary(locale).offers;
  const url = `${SITE_ORIGIN}${localePath(locale, "/offers")}`;
  const offer = (position: number, item: { name: string; summary: string }) => ({
    "@type": "ListItem",
    position,
    item: {
      "@type": "Offer",
      name: item.name,
      url,
      description: item.summary,
      availability: "https://schema.org/InStock",
      seller,
    },
  });
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: t.jsonLdName,
    url,
    itemListElement: [
      offer(1, t.offers.discovery),
      offer(2, t.offers.leadSystem),
      offer(3, t.offers.platform),
    ],
  };
}

const rowLinks = ["/case-studies/urban-stone", "/case-studies/queen-city-soundboard"];

export default async function OffersPage({ params }: Props) {
  const locale = await getLocale(params);
  const dict = getDictionary(locale);
  const t = dict.offers;
  const { pricing, actions } = dict.common;
  const l = (href: string) => localePath(locale, href);

  /** Public order: Discovery → Lead system (flagship) → Platform. */
  const publishedOffers = [
    { id: "discovery", ...t.offers.discovery, proof: null },
    {
      id: "lead-system",
      ...t.offers.leadSystem,
      proof: { href: l("/case-studies/urban-stone"), label: t.offers.leadSystem.proofLabel },
    },
    {
      id: "platform",
      ...t.offers.platform,
      proof: { href: l("/case-studies/queen-city-soundboard"), label: t.offers.platform.proofLabel },
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="py-24 px-6 grid-bg border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)] mb-4">
            {t.hero.eyebrow}
          </p>
          <h1 className="text-5xl font-bold tracking-tight mb-5 max-w-3xl">
            {t.hero.titleLead} <span className="gradient-text">{t.hero.titleAccent}</span>
          </h1>
          <p className="text-lg text-[var(--muted)] max-w-2xl leading-relaxed">{t.hero.body}</p>
        </div>
      </section>

      <section className="py-16 px-6 border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-xl font-semibold mb-6">{t.whoFor.heading}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.whoFor.rows.map((row, i) => (
              <Link
                key={row.title}
                href={l(rowLinks[i])}
                className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--card)] hover:border-[#d7dbe360] transition-colors"
              >
                <h3 className="text-lg font-semibold mb-2">{row.title}</h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">{row.body}</p>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-sm text-[var(--muted)]">{t.whoFor.agenticNote}</p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {publishedOffers.map((offer) => (
            <div key={offer.id} className="p-8 rounded-2xl border border-[var(--border)] bg-[var(--card)] flex flex-col">
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)] mb-3">
                {offer.tag}
              </p>
              <h2 className="text-2xl font-bold mb-2">{offer.name}</h2>
              <p className="text-3xl font-bold tracking-tight mb-4">{pricing.quoteOnInquiry}</p>
              <p className="text-[var(--muted)] leading-relaxed mb-6">{offer.summary}</p>
              <ul className="space-y-3 flex-1">
                {offer.includes.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[var(--muted)]">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#d7dbe3] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              {offer.proof ? (
                <Link
                  href={offer.proof.href}
                  className="mt-6 text-sm font-medium text-[#d7dbe3] hover:opacity-80 transition-opacity inline-flex items-center gap-1"
                >
                  {offer.proof.label} <ArrowRight size={14} />
                </Link>
              ) : null}
              <Link
                href={l("/contact")}
                className="mt-4 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-[var(--border)] text-sm font-medium hover:bg-[var(--background)] transition-colors"
              >
                {pricing.requestPricing} <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 px-6 border-t border-[var(--border)]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl font-semibold mb-6">{t.pricing.heading}</h2>
          <ul className="space-y-4">
            {t.pricing.rules.map((rule) => (
              <li key={rule} className="flex items-start gap-3 text-sm text-[var(--muted)]">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#d7dbe3] flex-shrink-0" />
                {rule}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-[var(--muted)] leading-relaxed">{t.pricing.afterLaunch}</p>
          <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">{t.pricing.capacity}</p>
        </div>
      </section>

      <section className="py-20 px-6 border-t border-[var(--border)]">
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
              {t.cta.book} <ArrowRight size={16} />
            </Link>
            <Link
              href={l("/contact")}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-[var(--border)] text-sm font-medium hover:bg-[var(--card)] transition-colors"
            >
              {pricing.requestPricing}
            </Link>
            <Link
              href={l("/terms")}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-[var(--border)] text-sm font-medium hover:bg-[var(--card)] transition-colors"
            >
              {actions.readTerms}
            </Link>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(offerJsonLd(locale)) }}
      />
    </div>
  );
}
