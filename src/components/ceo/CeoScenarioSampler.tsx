"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Pause, Play, RotateCcw } from "lucide-react";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";

type Props = {
  locale: Locale;
  t: Dictionary["lab"]["sampler"];
};

export default function CeoScenarioSampler({ locale, t }: Props) {
  const { turns, stack } = t;
  const [activeStep, setActiveStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const lastStep = turns.length - 1;
  const isPlaying = playing && activeStep < lastStep;
  const turn = turns[activeStep];

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveStep((current) => Math.min(current + 1, lastStep));
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isPlaying, lastStep]);

  function reset() {
    setPlaying(false);
    setActiveStep(0);
  }

  return (
    <div className="min-h-screen">
      <section className="py-12 px-6 border-b border-[var(--border)] bg-[var(--card)]">
        <div className="max-w-6xl mx-auto">
          <Link
            href={localePath(locale, "/case-studies/openclaw-agent")}
            className="inline-flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors mb-7"
          >
            <ArrowLeft size={15} /> {t.back}
          </Link>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#f3f4f6]">
              {t.eyebrow}
            </span>
            <span className="text-xs border border-amber-400/40 text-amber-200 px-2.5 py-1 rounded-full">
              {t.status}
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold max-w-3xl">
            {t.title}
          </h1>
          <p className="mt-4 text-[var(--muted)] leading-relaxed max-w-2xl">
            {t.intro}
          </p>
        </div>
      </section>

      <section className="py-10 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1.6fr)_minmax(260px,0.8fr)] gap-10">
          <div>
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-[var(--muted)]">
                  {t.walkthrough}
                </p>
                <h2 className="text-xl font-semibold mt-1">{t.walkthroughTitle}</h2>
              </div>
              <span className="font-mono text-sm text-[var(--muted)]" aria-live="polite">
                {String(activeStep + 1).padStart(2, "0")} / {String(turns.length).padStart(2, "0")}
              </span>
            </div>

            <div className="border-y border-[var(--border)] py-8 min-h-64" aria-live="polite">
              <div className="flex items-center gap-3 mb-5">
                <span className="text-xs font-semibold text-[#f3f4f6] border border-[#f3f4f6]/30 px-2.5 py-1 rounded-full">
                  {turn.role}
                </span>
                <h3 className="text-lg font-semibold">{turn.title}</h3>
              </div>
              <p className="text-lg leading-relaxed max-w-2xl">{turn.text}</p>
            </div>

            <div
              className="h-1 bg-[var(--border)] mt-6 mb-5"
              role="progressbar"
              aria-label={t.progressLabel}
              aria-valuemin={1}
              aria-valuemax={turns.length}
              aria-valuenow={activeStep + 1}
            >
              <div
                className="h-full bg-[#f3f4f6] transition-[width] duration-300 motion-reduce:transition-none"
                style={{ width: `${((activeStep + 1) / turns.length) * 100}%` }}
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveStep((current) => Math.max(0, current - 1))}
                disabled={activeStep === 0}
                className="inline-flex items-center gap-2 border border-[var(--border)] px-3 py-2 text-sm disabled:opacity-40 hover:bg-[var(--card)]"
                aria-label={t.previousLabel}
              >
                <ArrowLeft size={15} /> {t.previous}
              </button>
              {isPlaying ? (
                <button
                  type="button"
                  onClick={() => setPlaying(false)}
                  className="inline-flex items-center gap-2 bg-[#f3f4f6] text-[#061018] px-3 py-2 text-sm font-semibold"
                  aria-label={t.pauseLabel}
                >
                  <Pause size={15} /> {t.pause}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  disabled={reducedMotion || activeStep === turns.length - 1}
                  className="inline-flex items-center gap-2 bg-[#f3f4f6] text-[#061018] px-3 py-2 text-sm font-semibold disabled:opacity-40"
                  aria-label={t.playLabel}
                  title={reducedMotion ? t.playDisabledTitle : undefined}
                >
                  <Play size={15} /> {t.play}
                </button>
              )}
              <button
                type="button"
                onClick={() => setActiveStep((current) => Math.min(turns.length - 1, current + 1))}
                disabled={activeStep === turns.length - 1}
                className="inline-flex items-center gap-2 border border-[var(--border)] px-3 py-2 text-sm disabled:opacity-40 hover:bg-[var(--card)]"
                aria-label={t.nextLabel}
              >
                {t.next} <ArrowRight size={15} />
              </button>
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-2 border border-[var(--border)] px-3 py-2 text-sm hover:bg-[var(--card)]"
                aria-label={t.resetLabel}
              >
                <RotateCcw size={15} /> {t.reset}
              </button>
            </div>
            {reducedMotion && (
              <p className="mt-3 text-xs text-[var(--muted)]">
                {t.reducedMotion}
              </p>
            )}
          </div>

          <aside className="border-t lg:border-t-0 lg:border-l border-[var(--border)] pt-6 lg:pt-0 lg:pl-8">
            <p className="text-xs uppercase tracking-widest text-[var(--muted)] mb-5">
              {t.stackHeading}
            </p>
            <dl className="divide-y divide-[var(--border)]">
              {stack.map(({ label, value }) => (
                <div className="py-3" key={label}>
                  <dt className="text-xs text-[var(--muted)]">{label}</dt>
                  <dd className="mt-1 text-sm">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-xs text-[var(--muted)] leading-relaxed">
              {t.stackNote}
            </p>
            <Link
              href={localePath(locale, "/case-studies/openclaw-agent")}
              className="inline-flex items-center gap-2 mt-7 text-sm text-[#f3f4f6] hover:opacity-80"
            >
              {t.openclawLink} <ArrowRight size={14} />
            </Link>
          </aside>
        </div>
      </section>
    </div>
  );
}