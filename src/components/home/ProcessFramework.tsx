import { getDictionary } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/config";

const stepStyles = [
  { number: "01", accent: "#d7dbe3" },
  { number: "02", accent: "#c5cad3" },
  { number: "03", accent: "#f3f4f6" },
  { number: "04", accent: "#d7dbe3" },
];

export default function ProcessFramework({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).home.process;
  const steps = t.steps.map((step, i) => ({ ...step, ...stepStyles[i] }));
  return (
    <section className="py-24 px-6 bg-[var(--card)] grid-bg">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)] mb-3">
            {t.eyebrow}
          </p>
          <h2 className="text-4xl font-bold tracking-tight mb-4">
            {t.title}
          </h2>
          <p className="text-[var(--muted)] max-w-xl mx-auto">
            {t.body}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map(({ number, title, description, duration, accent }, i) => (
            <div key={number} className="relative">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div
                  aria-hidden
                  className="hidden lg:block absolute top-6 left-[calc(100%+12px)] w-6 border-t border-dashed border-[var(--border)]"
                />
              )}

              <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--background)] h-full flex flex-col">
                {/* Step number */}
                <div className="flex items-center justify-between mb-5">
                  <span
                    className="text-3xl font-bold"
                    style={{
                      background: `linear-gradient(135deg, ${accent}, ${accent}60)`,
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {number}
                  </span>
                  <span className="text-xs border border-[var(--border)] rounded-full px-2 py-0.5 text-[var(--muted)]">
                    {duration}
                  </span>
                </div>

                <h3 className="text-lg font-semibold mb-3">{title}</h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed flex-1">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
