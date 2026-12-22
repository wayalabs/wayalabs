import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { lang } from "next/root-params";
import { isLocale, localePath, defaultLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";

export default async function NotFound() {
  const current = await lang();
  const locale = isLocale(current) ? current : defaultLocale;
  const { notFound: t } = getDictionary(locale).common;

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6">
      <div className="text-center">
        <div className="text-8xl font-bold gradient-text mb-4">404</div>
        <h1 className="text-2xl font-bold mb-3">{t.title}</h1>
        <p className="text-[var(--muted)] mb-8 max-w-sm">{t.body}</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href={localePath(locale, "/")}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#f3f4f6] text-[#07080c] hover:bg-[#d7dbe3] font-medium hover:opacity-90 transition-opacity text-sm"
          >
            {t.home} <ArrowRight size={15} />
          </Link>
          <Link
            href={localePath(locale, "/contact")}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[var(--border)] text-sm hover:bg-[var(--card)] transition-colors"
          >
            {t.contact}
          </Link>
        </div>
      </div>
    </div>
  );
}
