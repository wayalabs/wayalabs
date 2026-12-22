import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";

/** Inquiry-based pricing note: no published prices, points to the inquiry form. */
export function NewCustomerNote({ locale, centered = false }: { locale: Locale; centered?: boolean }) {
  const { pricing } = getDictionary(locale).common;
  return (
    <p className={`mt-8 text-sm text-[var(--muted)] ${centered ? "text-center" : ""}`}>
      <Link href={localePath(locale, "/contact")} className="text-[var(--foreground)] underline underline-offset-4">
        {pricing.noteLink}
      </Link>
      {pricing.noteRest}
    </p>
  );
}
