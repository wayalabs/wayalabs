import type { Metadata } from "next";
import { ogImages } from "@/lib/seo";
import { localeMeta, localePath, locales, type Locale } from "./config";

/** hreflang alternates for a route that exists in every locale. */
export function languageAlternates(path: string): Record<string, string> {
  return {
    ...Object.fromEntries(locales.map((locale) => [locale, localePath(locale, path)])),
    "x-default": localePath("en", path),
  };
}

/** Canonical, hreflang, and Open Graph defaults shared by every localized page. */
export function pageMetadata(
  locale: Locale,
  path: string,
  fields: { title?: string; description: string },
): Metadata {
  const canonical = localePath(locale, path);
  return {
    ...(fields.title ? { title: fields.title } : {}),
    description: fields.description,
    alternates: { canonical, languages: languageAlternates(path) },
    openGraph: {
      url: path === "/" && locale === "en" ? "https://wayalabs.com" : canonical,
      images: ogImages,
      locale: localeMeta[locale].ogLocale,
    },
  };
}
