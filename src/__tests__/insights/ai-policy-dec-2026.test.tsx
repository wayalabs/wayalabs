import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { insightPosts } from "@/lib/data/insights";
import { localizeInsight } from "@/i18n/localize-insight";
import { insights as insightMessages } from "@/i18n/messages/insights";
import { InsightMarkdown } from "@/components/insights/InsightMarkdown";

vi.mock("next/link", () => ({
  default: ({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) => (
    <a href={href} className={className}>
      {children}
    </a>
  ),
}));

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("NEXT_NOT_FOUND");
  },
}));

const SLUG = "ai-policy-fragmented-world-dec-2026";
const CANONICAL = `https://wayalabs.com/insights/${SLUG}`;

describe("AI policy Dec 2026 insight", () => {
  const post = insightPosts.find((item) => item.slug === SLUG);

  it("is the newest post", () => {
    expect(insightPosts[0].slug).toBe(SLUG);
    expect(post?.category).toBe("Strategy");
  });

  it("keeps the shipped body in sync with the markdown source file", () => {
    const raw = readFileSync(
      path.join(process.cwd(), "src/content/insights", `${SLUG}.md`),
      "utf8",
    );
    const expected = raw.replace(/^---\n[\s\S]*?\n---\n+/, "").replace(/^# .*\n+/, "");
    expect(post?.body?.trimEnd()).toBe(expected.trimEnd());
  });

  it("renders headings, tables, and the source list on the slug page", async () => {
    const { default: InsightDetailPage } = await import("@/app/[lang]/insights/[slug]/page");
    const ui = await InsightDetailPage({ params: Promise.resolve({ lang: "en", slug: SLUG }) });
    const { container } = render(ui);

    expect(screen.getByRole("heading", { level: 1, name: post!.title })).toBeDefined();
    expect(screen.getByRole("heading", { name: /1\. Executive Summary/ })).toBeDefined();
    expect(screen.getByRole("heading", { name: /^Sources$/ })).toBeDefined();
    expect(container.querySelectorAll("table").length).toBeGreaterThanOrEqual(2);
    expect(container.querySelectorAll("ol li").length).toBeGreaterThanOrEqual(60);
  });

  it("shows the byline and keeps internal process notes and first person out of the article", async () => {
    expect(post?.author).toBe("Edward Mercado, Founder of Wayalabs");
    const { default: InsightDetailPage } = await import("@/app/[lang]/insights/[slug]/page");
    const ui = await InsightDetailPage({ params: Promise.resolve({ lang: "en", slug: SLUG }) });
    const { container } = render(ui);
    expect(container.textContent).toContain("By Edward Mercado, Founder of Wayalabs");
    const text = container.textContent ?? "";
    expect(text).not.toMatch(/draft-for-review|original draft|characters missing|rebuilt from sources/i);
    expect(post!.body).not.toMatch(/\bI (?:did|could|found|understood)\b/);
    expect(post!.body).not.toContain("Edward");
    const source = readFileSync(
      path.join(process.cwd(), "src/content/insights", `${SLUG}.md`),
      "utf8",
    );
    expect(source).toMatch(/^author: "Edward Mercado, Founder of Wayalabs"$/m);
    expect(source).not.toMatch(/^status:/m);
  });

  it("permanently redirects the November research note to this article", async () => {
    const { default: nextConfig } = await import("../../../next.config");
    const redirects = await nextConfig.redirects!();
    expect(redirects).toContainEqual({
      source: "/research/ai-policy-fragmented-world-nov-2026",
      destination: `/insights/${SLUG}`,
      permanent: true,
    });
  });

  it("emits Article JSON-LD with the canonical URL", async () => {
    const { default: InsightDetailPage } = await import("@/app/[lang]/insights/[slug]/page");
    const ui = await InsightDetailPage({ params: Promise.resolve({ lang: "en", slug: SLUG }) });
    const { container } = render(ui);
    const script = container.querySelector('script[type="application/ld+json"]');
    expect(script).not.toBeNull();
    const data = JSON.parse(script!.textContent ?? "{}");
    expect(data["@type"]).toBe("Article");
    expect(data.datePublished).toBe("2026-12-07");
    expect(data.mainEntityOfPage["@id"]).toBe(CANONICAL);
    expect(data.author).toMatchObject({
      "@type": "Person",
      name: "Edward Mercado",
      jobTitle: "Founder",
      worksFor: { "@type": "Organization", name: "Wayalabs" },
    });
  });

  it("sets canonical, Open Graph, and Twitter metadata", async () => {
    const { generateMetadata } = await import("@/app/[lang]/insights/[slug]/page");
    const meta = await generateMetadata({ params: Promise.resolve({ lang: "en", slug: SLUG }) });
    expect(meta.title).toBe(post!.title);
    expect(meta.description).toBe(post!.excerpt);
    expect(meta.alternates?.canonical).toBe(CANONICAL);
    expect(meta.openGraph).toMatchObject({
      type: "article",
      url: CANONICAL,
      title: post!.title,
      publishedTime: "2026-12-07",
      authors: ["Edward Mercado"],
    });
    expect(meta.twitter).toMatchObject({ card: "summary_large_image", title: post!.title });
  });

  it("leaves posts without publishedAt on the original metadata and without JSON-LD", async () => {
    const { default: InsightDetailPage, generateMetadata } = await import("@/app/[lang]/insights/[slug]/page");
    const legacy = insightPosts.find((item) => !item.publishedAt)!;
    const meta = await generateMetadata({ params: Promise.resolve({ lang: "en", slug: legacy.slug }) });
    expect(meta.alternates?.canonical).toBe(`/insights/${legacy.slug}`);
    const ui = await InsightDetailPage({ params: Promise.resolve({ lang: "en", slug: legacy.slug }) });
    const { container } = render(ui);
    expect(container.querySelector('script[type="application/ld+json"]')).toBeNull();
  });

  it("renders mermaid fences as labelled source and escapes nothing unsafe", () => {
    const { container } = render(
      <InsightMarkdown content={"```mermaid\ngraph TD\n  A-->B\n```"} />,
    );
    expect(container.textContent).toContain("Diagram (Mermaid source)");
    expect(container.querySelector("pre code")?.textContent).toContain("A-->B");
  });
});

describe("Spanish insights", () => {
  const PAGE = "@/app/[lang]/insights/[slug]/page";

  it("renders Spanish headings for a post without a body", async () => {
    const { default: InsightDetailPage, generateMetadata } = await import(PAGE);
    const slug = "chatbot-deflection-metrics";
    const ui = await InsightDetailPage({ params: Promise.resolve({ lang: "es", slug }) });
    const { container } = render(ui);
    expect(screen.getByRole("heading", { name: "Por qué importa" })).toBeDefined();
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
      insightMessages.es.posts[slug].title,
    );
    expect(container.querySelector('a[href="/es/insights"]')).not.toBeNull();
    expect(container.textContent).not.toContain(insightMessages.es.detail.englishBodyNote);
    const meta = await generateMetadata({ params: Promise.resolve({ lang: "es", slug }) });
    expect(meta.alternates?.canonical).toBe(`/es/insights/${slug}`);
    expect(meta.alternates?.languages).toMatchObject({ en: `/insights/${slug}`, es: `/es/insights/${slug}` });
  });

  it("shows the English-body note, no JSON-LD, and an English canonical for the Dec 2026 article", async () => {
    const { default: InsightDetailPage, generateMetadata } = await import(PAGE);
    const ui = await InsightDetailPage({ params: Promise.resolve({ lang: "es", slug: SLUG }) });
    const { container } = render(ui);
    expect(container.textContent).toContain(insightMessages.es.detail.englishBodyNote);
    expect(container.querySelector('script[type="application/ld+json"]')).toBeNull();
    expect(screen.getByRole("heading", { name: /1\. Executive Summary/ })).toBeDefined();
    const meta = await generateMetadata({ params: Promise.resolve({ lang: "es", slug: SLUG }) });
    expect(meta.alternates?.canonical).toBe(CANONICAL);
    expect(meta.title).toBe(insightMessages.es.posts[SLUG].title);
  });

  it("rejects unknown locales", async () => {
    const { default: InsightDetailPage } = await import(PAGE);
    await expect(
      InsightDetailPage({ params: Promise.resolve({ lang: "fr", slug: SLUG }) }),
    ).rejects.toThrow("NEXT_NOT_FOUND");
  });

  it("localizeInsight passes English through unchanged", () => {
    for (const item of insightPosts) expect(localizeInsight(item, "en")).toBe(item);
  });

  it("has a Spanish translation for every post with matching section shapes", () => {
    for (const item of insightPosts) {
      const tr = insightMessages.es.posts[item.slug];
      expect(tr, item.slug).toBeDefined();
      const localized = localizeInsight(item, "es");
      expect(localized.title).toBe(tr.title);
      expect(localized.readTime).toMatch(/min de lectura$/);
      if (item.body) {
        expect(localized.sections).toBe(item.sections);
      } else {
        expect(tr.sections, item.slug).toBeDefined();
        expect(tr.sections!.checklist).toHaveLength(item.sections.checklist.length);
        expect(tr.sections!.metrics).toHaveLength(item.sections.metrics.length);
      }
    }
  });
});

