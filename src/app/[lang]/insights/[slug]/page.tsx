import type { Metadata } from "next";
import { ogImages, pageOpenGraph, serializeJsonLd, SITE_ORIGIN } from "@/lib/seo";
import Link from "next/link";
import { CAL_BOOKING_URL } from "@/lib/booking";
import { NewCustomerNote } from "@/components/offers/NewCustomerNote";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, FileDown } from "lucide-react";
import { categoryColors, insightPosts, type InsightPost } from "@/lib/data/insights";
import { InsightMarkdown } from "@/components/insights/InsightMarkdown";
import { isSafeSitePath } from "@/lib/safe-url";
import { getLocale } from "@/i18n/server";
import { getDictionary } from "@/i18n/dictionary";
import { localeMeta, localePath, locales } from "@/i18n/config";
import { languageAlternates } from "@/i18n/metadata";
import { localizeInsight } from "@/i18n/localize-insight";

interface Props {
  params: Promise<{ lang: string; slug: string }>;
}

export function generateStaticParams() {
  return locales.flatMap((lang) => insightPosts.map((post) => ({ lang, slug: post.slug })));
}

function articleJsonLd(post: InsightPost) {
  const url = `${SITE_ORIGIN}/insights/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: post.authorProfile
      ? {
          "@type": "Person",
          name: post.authorProfile.name,
          jobTitle: post.authorProfile.jobTitle,
          worksFor: { "@type": "Organization", name: "Wayalabs", url: SITE_ORIGIN },
        }
      : { "@type": "Organization", name: "Wayalabs", url: SITE_ORIGIN },
    publisher: {
      "@type": "Organization",
      name: "Wayalabs",
      url: SITE_ORIGIN,
      logo: { "@type": "ImageObject", url: `${SITE_ORIGIN}/apple-touch-icon.png` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    image: ogImages.map((image) => `${SITE_ORIGIN}${image.url}`),
    articleSection: post.category,
    ...(post.tags?.length ? { keywords: post.tags.join(", ") } : {}),
    inLanguage: "en-US",
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getLocale(params);
  const { slug } = await params;
  const source = insightPosts.find((item) => item.slug === slug);

  if (!source) {
    return {};
  }

  const post = localizeInsight(source, locale);
  const ogLocale = localeMeta[locale].ogLocale;
  // Posts with an English-only body keep the English page as the canonical.
  const canonicalLocale = source.body ? "en" : locale;
  const alternates = {
    canonical: source.publishedAt
      ? canonicalLocale === "en"
        ? `${SITE_ORIGIN}/insights/${slug}`
        : `${SITE_ORIGIN}${localePath(canonicalLocale, `/insights/${slug}`)}`
      : localePath(canonicalLocale, `/insights/${slug}`),
    ...(source.body ? {} : { languages: languageAlternates(`/insights/${slug}`) }),
  };

  if (post.publishedAt) {
    const canonical = alternates.canonical;
    const authorName = post.authorProfile?.name ?? post.author ?? "Wayalabs";
    return {
      title: post.title,
      description: post.excerpt,
      keywords: post.tags,
      authors: [{ name: authorName }],
      alternates,
      openGraph: {
        type: "article",
        siteName: "Wayalabs",
        locale: ogLocale,
        url: canonical,
        title: post.title,
        description: post.excerpt,
        images: ogImages,
        publishedTime: post.publishedAt,
        modifiedTime: post.publishedAt,
        authors: [authorName],
        section: post.category,
        tags: post.tags,
      },
      twitter: {
        card: "summary_large_image",
        creator: "@wayalabs",
        title: post.title,
        description: post.excerpt,
        images: ogImages.map((image) => ({ url: image.url, alt: image.alt })),
      },
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    alternates,
    openGraph: {
      ...pageOpenGraph(alternates.canonical),
      ...(locale === "en" ? {} : { locale: ogLocale }),
    },
  };
}

export default async function InsightDetailPage({ params }: Props) {
  const locale = await getLocale(params);
  const { slug } = await params;
  const source = insightPosts.find((item) => item.slug === slug);

  if (!source) {
    notFound();
  }

  const t = getDictionary(locale).insights;
  const post = localizeInsight(source, locale);
  const accent = categoryColors[source.category] ?? post.accent;
  const showEnglishNote = locale !== "en" && Boolean(post.body);
  const pdfHref = post.pdfUrl && isSafeSitePath(post.pdfUrl) ? post.pdfUrl : undefined;

  return (
    <div className="min-h-screen">
      {post.publishedAt && locale === "en" ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd(post)) }}
        />
      ) : null}
      <section className="py-20 px-6 grid-bg border-b border-[var(--border)]">
        <div className="max-w-4xl mx-auto">
          <Link
            href={localePath(locale, "/insights")}
            className="inline-flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors mb-8"
          >
            <ArrowLeft size={14} /> {t.detail.allInsights}
          </Link>

          <span
            className="text-xs font-medium px-2.5 py-1 rounded-full inline-block mb-4"
            style={{ color: accent, background: `${accent}18` }}
          >
            {post.category}
          </span>

          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4 break-words text-balance">{post.title}</h1>
          <p className="text-lg text-[var(--muted)] leading-relaxed mb-6">{post.excerpt}</p>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--muted)]">
            {post.author ? <span>{t.detail.by} {post.author}</span> : null}
            <span>{post.date}</span>
            <span className="flex items-center gap-1">
              <Clock size={11} /> {post.readTime}
            </span>
            {pdfHref ? (
              <a
                href={pdfHref}
                className="inline-flex items-center gap-1.5 text-[var(--foreground)] hover:opacity-80"
              >
                <FileDown size={12} /> {t.detail.downloadPdf}
              </a>
            ) : null}
          </div>
        </div>
      </section>

      <section className="py-16 px-6">
        <article className="max-w-4xl mx-auto min-w-0 space-y-12 overflow-x-hidden">
          {showEnglishNote ? (
            <p className="text-xs text-[var(--muted)] px-4 py-2.5 rounded-xl border border-[var(--border)]">
              {t.detail.englishBodyNote}
            </p>
          ) : null}

          <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--card)]">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)] mb-3">
              {t.detail.whyThisMatters}
            </h2>
            <p className="leading-relaxed">{post.sections.context}</p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)] mb-4">
              {t.detail.recommendedApproach}
            </h2>
            <p className="text-[var(--muted)] leading-relaxed">{post.sections.approach}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--card)]">
              <h2 className="text-sm font-semibold mb-4">{t.detail.implementationChecklist}</h2>
              <ul className="space-y-2.5">
                {post.sections.checklist.map((item) => (
                  <li key={item} className="text-sm text-[var(--muted)] flex items-start gap-2.5">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--card)]">
              <h2 className="text-sm font-semibold mb-4">{t.detail.metricsToTrack}</h2>
              <ul className="space-y-2.5">
                {post.sections.metrics.map((metric) => (
                  <li key={metric} className="text-sm text-[var(--muted)] flex items-start gap-2.5">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
                    {metric}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div
            className="p-6 rounded-2xl border bg-[var(--background)]"
            style={{ borderColor: `${accent}55` }}
          >
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)] mb-2">
              {t.detail.keyTakeaway}
            </h2>
            <p className="leading-relaxed">{post.sections.takeaway}</p>
          </div>

          {post.body ? (
            <div className="pt-4 border-t border-[var(--border)]">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)] mb-6">
                {t.detail.fullBrief}
              </h2>
              {pdfHref ? (
                <p className="text-sm text-[var(--muted)] mb-8">
                  {t.detail.pdfParagraph}{" "}
                  <a href={pdfHref} className="underline underline-offset-2 decoration-[var(--border)] hover:text-[var(--foreground)]">
                    {t.detail.pdfLink}
                  </a>
                  .
                </p>
              ) : null}
              <InsightMarkdown content={post.body} />
            </div>
          ) : null}
        </article>
      </section>

      <section className="py-20 px-6 border-t border-[var(--border)] bg-[var(--card)]">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">{t.detail.ctaTitle}</h2>
          <p className="text-[var(--muted)] mb-8">
            {t.detail.ctaBody}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href={CAL_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#f3f4f6] text-[#07080c] hover:bg-[#d7dbe3] font-semibold hover:opacity-90 transition-opacity"
            >
              {getDictionary(locale).common.actions.bookCall} <ArrowRight size={16} />
            </Link>
            <Link
              href={localePath(locale, "/offers")}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-[var(--border)] text-sm font-medium hover:bg-[var(--card)] transition-colors"
            >
              {getDictionary(locale).common.actions.seeOffers}
            </Link>
          </div>
          <NewCustomerNote locale={locale} centered />
        </div>
      </section>
    </div>
  );
}