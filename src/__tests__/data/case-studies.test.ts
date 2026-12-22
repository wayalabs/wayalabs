import { describe, it, expect } from "vitest";
import { caseStudies } from "@/lib/data/case-studies";
import { caseStudies as messages } from "@/i18n/messages/caseStudies";
import { localizeCaseStudy } from "@/i18n/localize-case-study";

const REQUIRED_FIELDS = ["id", "title", "client", "category", "summary"] as const;

describe("caseStudies data — smoke tests", () => {
  it("exports at least one case study", () => {
    expect(caseStudies.length).toBeGreaterThanOrEqual(1);
  });

  it("has unique ids", () => {
    const ids = caseStudies.map((cs) => cs.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  caseStudies.forEach((study) => {
    describe(study.title, () => {
      REQUIRED_FIELDS.forEach((field) => {
        it(`has a non-empty ${field}`, () => {
          expect((study as Record<string, unknown>)[field]).toBeTruthy();
        });
      });

      it("has at least one tag", () => {
        expect(study.tags.length).toBeGreaterThanOrEqual(1);
      });

      it("has at least one impact item", () => {
        expect(study.impact.length).toBeGreaterThanOrEqual(1);
        study.impact.forEach((item) => {
          expect(typeof item).toBe("string");
          expect(item.length).toBeGreaterThan(0);
        });
      });

      it("has a non-empty problem description", () => {
        expect(study.problem.length).toBeGreaterThan(10);
      });

      it("has a non-empty approach description", () => {
        expect(study.approach.length).toBeGreaterThan(10);
      });
    });
  });
});

describe("caseStudies translations", () => {
  const FIELDS = [
    "title",
    "client",
    "category",
    "tags",
    "summary",
    "problem",
    "approach",
    "architecture",
    "timeline",
    "impactHeading",
    "impact",
    "nextIteration",
  ] as const;

  it("English table equals the canonical data", () => {
    caseStudies.forEach((study) => {
      const en = messages.en.studies[study.id];
      FIELDS.forEach((field) => {
        expect(en[field], `${study.id}.${field}`).toEqual(study[field]);
      });
    });
  });

  it("Spanish has the same ids as the canonical data", () => {
    const ids = caseStudies.map((s) => s.id).sort();
    expect(Object.keys(messages.en.studies).sort()).toEqual(ids);
    expect(Object.keys(messages.es.studies).sort()).toEqual(ids);
  });

  it("Spanish matches English shape with non-empty strings", () => {
    caseStudies.forEach((study) => {
      const en = messages.en.studies[study.id];
      const es = messages.es.studies[study.id];
      FIELDS.forEach((field) => {
        const e = en[field];
        const v = es[field];
        if (Array.isArray(e)) {
          expect(Array.isArray(v), `${study.id}.${field}`).toBe(true);
          expect((v as string[]).length).toBe(e.length);
          (v as string[]).forEach((item) => expect(item.length).toBeGreaterThan(0));
        } else if (e === "") {
          expect(v).toBe("");
        } else {
          expect(typeof v).toBe("string");
          expect((v as string).length).toBeGreaterThan(0);
        }
      });
    });
  });

  it("localizeCaseStudy keeps canonical ids, urls and accent category", () => {
    const base = caseStudies[0];
    const es = localizeCaseStudy(base, "es");
    expect(es.id).toBe(base.id);
    expect(es.url).toBe(base.url);
    expect(es.category).toBe(base.category);
    expect(es.categoryLabel).toBe(messages.es.studies[base.id].category);
  });
});
