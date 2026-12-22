import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { getDictionary } from "@/i18n/dictionary";
import { localePath, type Locale } from "@/i18n/config";

const projects = [
  {
    id: "urban-stone",
    href: "/case-studies/urban-stone",
    externalUrl: "https://urbanstone.co",
    accentColor: "#d7dbe3",
  },
  {
    id: "queen-city-soundboard",
    href: "/case-studies/queen-city-soundboard",
    externalUrl: "https://queencitysoundboard.com",
    accentColor: "#c5cad3",
  },
  {
    id: "openclaw-agent",
    href: "/case-studies/openclaw-agent",
    externalUrl: null,
    accentColor: "#f3f4f6",
  },
  {
    id: "grok-operators",
    href: "/case-studies/grok-operators",
    externalUrl: null,
    accentColor: "#d7dbe3",
  },
] as const;

export default function FeaturedProjects({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).caseStudies.featured;
  return (
    <section className="py-24 px-6 bg-[var(--background)]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)] mb-3">
              {t.eyebrow}
            </p>
            <h2 className="text-4xl font-bold tracking-tight">{t.heading}</h2>
          </div>
          <Link
            href={localePath(locale, "/case-studies")}
            className="inline-flex items-center gap-2 text-sm text-[#d7dbe3] hover:opacity-80 transition-opacity whitespace-nowrap"
          >
            {t.allCaseStudies} <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map(({ id, href, externalUrl, accentColor }) => {
            const { title, subtitle, category, description, tags, stack } =
              t.projects[id];
            return (
              <article
                key={id}
                className="group relative flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--card)] overflow-hidden hover:border-opacity-60 transition-all duration-300"
                style={{ "--accent": accentColor } as React.CSSProperties}
              >
                {/* Top accent bar */}
                <div
                  className="h-0.5"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
                  }}
                />

                {/* Card body */}
                <div className="p-8 flex flex-col flex-1">
                  {/* Category badge */}
                  <span
                    className="text-xs font-medium px-2 py-0.5 rounded-full w-fit mb-5"
                    style={{
                      color: accentColor,
                      background: `${accentColor}18`,
                    }}
                  >
                    {category}
                  </span>

                  <h3 className="text-xl font-semibold mb-1">{title}</h3>
                  <p className="text-sm text-[var(--muted)] mb-4">{subtitle}</p>
                  <p className="text-sm text-[var(--muted)] leading-relaxed flex-1 mb-6">
                    {description}
                  </p>

                  {/* Tags */}
                  {/* Stack badges — accent-coloured tech pills */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-medium rounded-full px-2.5 py-0.5"
                        style={{
                          color: accentColor,
                          background: `${accentColor}1a`,
                          border: `1px solid ${accentColor}38`,
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  {/* Feature / concept tags */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs border border-[var(--border)] rounded-full px-2.5 py-0.5 text-[var(--muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between">
                    <Link
                      href={localePath(locale, href)}
                      className="text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all"
                      style={{ color: accentColor }}
                    >
                      {t.readCaseStudy} <ArrowRight size={14} />
                    </Link>
                    {externalUrl && (
                      <a
                        href={externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
                        aria-label={t.visitProject}
                      >
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
