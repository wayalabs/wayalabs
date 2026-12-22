import type { CaseStudy } from "@/lib/data/case-studies";
import { caseStudies as messages } from "./messages/caseStudies";
import type { Locale } from "./config";

export type LocalizedCaseStudy = Omit<
  CaseStudy,
  | "title"
  | "client"
  | "tags"
  | "summary"
  | "problem"
  | "approach"
  | "architecture"
  | "timeline"
  | "impactHeading"
  | "impact"
  | "nextIteration"
> & {
  title: string;
  client: string;
  tags: string[];
  summary: string;
  problem: string;
  approach: string;
  architecture: string[];
  timeline: string;
  impactHeading: string;
  impact: string[];
  nextIteration: string;
  /** Translated category label. `category` keeps the English key used for accent colors. */
  categoryLabel: string;
};

type StudyId = keyof (typeof messages)["en"]["studies"];

/** Merge translated text over the canonical English study. */
export function localizeCaseStudy(study: CaseStudy, locale: Locale): LocalizedCaseStudy {
  const t = messages[locale].studies[study.id as StudyId];
  return {
    ...study,
    ...t,
    categoryLabel: t.category,
    category: study.category,
  } as LocalizedCaseStudy;
}
