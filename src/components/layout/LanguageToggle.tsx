"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LOCALE_COOKIE,
  LOCALE_COOKIE_MAX_AGE,
  localeMeta,
  localePath,
  locales,
  stripLocale,
  type Locale,
} from "@/i18n/config";
import { cn } from "@/lib/utils";

type Props = {
  locale: Locale;
  label: string;
  switchTo: string;
  className?: string;
};

/** EN / ES switch. Each option links to the same page in that language and remembers the choice in a cookie. */
export default function LanguageToggle({ locale, label, switchTo, className }: Props) {
  const pathname = usePathname();
  const { path } = stripLocale(pathname);

  return (
    <nav
      aria-label={label}
      className={cn(
        "inline-flex items-center rounded-lg border border-[var(--border)] p-0.5 text-xs font-semibold",
        className,
      )}
    >
      {locales.map((target) => {
        const active = target === locale;
        const base = "px-2.5 py-1 rounded-md transition-colors";
        if (active) {
          return (
            <span
              key={target}
              lang={localeMeta[target].htmlLang}
              aria-current="true"
              className={cn(base, "bg-[#f3f4f6] text-[#07080c]")}
            >
              {localeMeta[target].label}
            </span>
          );
        }
        return (
          <Link
            key={target}
            href={localePath(target, path)}
            hrefLang={localeMeta[target].htmlLang}
            lang={localeMeta[target].htmlLang}
            prefetch={false}
            aria-label={`${switchTo} ${localeMeta[target].name}`}
            onClick={() => {
              document.cookie = `${LOCALE_COOKIE}=${target}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; samesite=lax`;
            }}
            className={cn(base, "text-[var(--muted)] hover:text-[var(--foreground)]")}
          >
            {localeMeta[target].label}
          </Link>
        );
      })}
    </nav>
  );
}
