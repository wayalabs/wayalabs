import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";

const proofHrefs = [
  "/case-studies/urban-stone",
  "/case-studies/queen-city-soundboard",
  "/offers",
  "/offers",
];

export default function OutcomeMetrics({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).home.audience;
  return (
    <section className="py-24 px-6 grid-bg">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)] mb-3">
            {t.eyebrow}
          </p>
          <h2 className="text-4xl font-bold tracking-tight mb-4">
            {t.title}
          </h2>
          <p className="text-[var(--muted)] max-w-xl mx-auto leading-relaxed">
            {t.body}
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {t.proofs.map(({ value, label, sub }, i) => (
            <Link
              key={label}
              href={localePath(locale, proofHrefs[i])}
              className="relative p-8 rounded-2xl border border-[var(--border)] bg-[var(--card)] overflow-hidden hover:border-[#d7dbe360] transition-colors"
            >
              <div
                aria-hidden
                className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl bg-[#d7dbe3]"
              />
              <div className="text-2xl font-bold mb-2 tracking-tight">{value}</div>
              <div className="text-sm font-medium text-[var(--foreground)] mb-1">{label}</div>
              <div className="text-xs text-[var(--muted)]">{sub}</div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
