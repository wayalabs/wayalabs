export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];

/** English keeps the original unprefixed URLs. Spanish lives under /es. */
export const defaultLocale: Locale = "en";

export const LOCALE_COOKIE = "wayalabs-lang";
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export function isLocale(value: string | undefined): value is Locale {
  return value !== undefined && (locales as readonly string[]).includes(value);
}

const EXTERNAL = /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i;

/**
 * Prefix a site path with the locale. English paths are returned unchanged so
 * existing URLs keep working; external links, mailto:, and anchors pass through.
 */
export function localePath(locale: Locale, href: string): string {
  if (EXTERNAL.test(href) || locale === defaultLocale) return href;
  if (href === "/") return `/${locale}`;
  return `/${locale}${href.startsWith("/") ? href : `/${href}`}`;
}

/** Remove a leading /es (or /en) so a pathname can be re-prefixed for another locale. */
export function stripLocale(pathname: string): { locale: Locale; path: string } {
  const [, first = "", ...rest] = pathname.split("/");
  if (isLocale(first) && first !== defaultLocale) {
    return { locale: first, path: `/${rest.join("/")}` };
  }
  return { locale: defaultLocale, path: pathname || "/" };
}

export const localeMeta: Record<
  Locale,
  { label: string; name: string; htmlLang: string; ogLocale: string }
> = {
  en: { label: "EN", name: "English", htmlLang: "en", ogLocale: "en_US" },
  es: { label: "ES", name: "Español", htmlLang: "es-419", ogLocale: "es_LA" },
};
