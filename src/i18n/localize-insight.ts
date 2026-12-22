import type { InsightPost } from "@/lib/data/insights";
import type { Locale } from "./config";
import { insights } from "./messages/insights";

/** Overlay the Spanish translation table on an English post. English is returned unchanged. */
export function localizeInsight(post: InsightPost, locale: Locale): InsightPost {
  if (locale === "en") return post;
  const tr = insights[locale].posts[post.slug];
  if (!tr) return post;
  return {
    ...post,
    title: tr.title,
    excerpt: tr.excerpt,
    category: tr.category,
    readTime: tr.readTime,
    date: tr.date,
    sections: post.body || !tr.sections ? post.sections : tr.sections,
  };
}
