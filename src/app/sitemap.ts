import type { MetadataRoute } from "next";
import { caseStudies } from "@/lib/data/case-studies";
import { insightPosts } from "@/lib/data/insights";
import { localePath, locales } from "@/i18n/config";
import { SITE_ORIGIN } from "@/lib/seo";

type Entry = { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" };

const staticRoutes: Entry[] = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" },
  { path: "/offers", priority: 1.0, changeFrequency: "monthly" },
  { path: "/ai-solutions", priority: 0.9, changeFrequency: "monthly" },
  { path: "/ai-solutions/chatbots", priority: 0.9, changeFrequency: "monthly" },
  { path: "/ai-solutions/agents", priority: 0.9, changeFrequency: "monthly" },
  { path: "/ai-solutions/integrations", priority: 0.9, changeFrequency: "monthly" },
  { path: "/case-studies", priority: 0.8, changeFrequency: "monthly" },
  { path: "/process", priority: 0.7, changeFrequency: "monthly" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" },
  { path: "/insights", priority: 0.7, changeFrequency: "weekly" },
  { path: "/lab/ceo-agent", priority: 0.5, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
];

const caseStudyRoutes: Entry[] = caseStudies.map((study) => ({
  path: `/case-studies/${study.id}`,
  priority: 0.8,
  changeFrequency: "monthly",
}));

const insightRoutes: Entry[] = insightPosts.map((post) => ({
  path: `/insights/${post.slug}`,
  priority: 0.6,
  changeFrequency: "monthly",
}));

const url = (locale: (typeof locales)[number], path: string) => {
  const localized = localePath(locale, path);
  return `${SITE_ORIGIN}${localized === "/" ? "" : localized}`;
};

/** One entry per locale, each pointing at its language alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [...staticRoutes, ...caseStudyRoutes, ...insightRoutes].flatMap(
    ({ path, priority, changeFrequency }) => {
      const languages = Object.fromEntries(locales.map((locale) => [locale, url(locale, path)]));
      return locales.map((locale) => ({
        url: url(locale, path),
        priority,
        changeFrequency,
        alternates: { languages },
      }));
    },
  );
}
