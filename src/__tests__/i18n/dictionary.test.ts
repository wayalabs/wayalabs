import { describe, expect, it } from "vitest";
import { dictionaries } from "@/i18n/dictionary";
import { insightPosts } from "@/lib/data/insights";
import { insights } from "@/i18n/messages/insights";

type Tree = string | Tree[] | { [key: string]: Tree };

/** Walks both trees and reports every place where Spanish does not mirror English. */
function shapeDiffs(en: Tree, es: Tree, path = "$"): string[] {
  if (typeof en === "string") {
    if (typeof es !== "string") return [`${path}: expected string`];
    // English may leave a field empty on purpose (no roadmap note, Spanish-only notice).
    return en === "" || es !== "" ? [] : [`${path}: Spanish is empty`];
  }
  if (Array.isArray(en)) {
    if (!Array.isArray(es) || es.length !== en.length) return [`${path}: array length differs`];
    return en.flatMap((item, i) => shapeDiffs(item, es[i], `${path}[${i}]`));
  }
  if (typeof es !== "object" || Array.isArray(es) || es === null) return [`${path}: expected object`];
  // The English post text is the canonical data in lib/data/insights.ts; only Spanish overlays live here.
  if (path === "$.insights.posts") return [];
  const keys = new Set([...Object.keys(en), ...Object.keys(es)]);
  return [...keys].flatMap((key) =>
    key in en && key in es
      ? shapeDiffs(en[key], es[key], `${path}.${key}`)
      : [`${path}.${key}: missing in ${key in en ? "es" : "en"}`],
  );
}

function strings(node: Tree): string[] {
  if (typeof node === "string") return [node];
  if (Array.isArray(node)) return node.flatMap(strings);
  return Object.values(node).flatMap(strings);
}

describe("dictionaries", () => {
  it("Spanish mirrors the English structure exactly", () => {
    expect(shapeDiffs(dictionaries.en as Tree, dictionaries.es as Tree)).toEqual([]);
  });

  it("translates the copy instead of repeating English", () => {
    const en = strings(dictionaries.en as Tree);
    const es = strings(dictionaries.es as Tree);
    const unchanged = en.filter((value, i) => value === es[i] && /[a-z]{4,}\s[a-z]{3,}/i.test(value));
    // Brand names, stack lists, and role labels may legitimately stay identical.
    expect(unchanged.length / en.length).toBeLessThan(0.1);
  });

  it("uses \"clientes potenciales nuevos\" instead of the English loanword \"leads\" in Spanish", () => {
    const es = strings(dictionaries.es as Tree);
    expect(es.filter((value) => /\bleads?\b(?!-)/i.test(value))).toEqual([]);
  });

  it("keeps brand names untranslated in Spanish", () => {
    const es = strings(dictionaries.es as Tree).join("\n");
    for (const brand of ["Wayalabs", "Urban Stone Collective", "Queen City Soundboard", "Onyx", "OpenClaw", "Grok"]) {
      expect(es).toContain(brand);
    }
  });
});

describe("insight translations", () => {
  it("cover every post", () => {
    expect(Object.keys(insights.es.posts).sort()).toEqual(insightPosts.map((post) => post.slug).sort());
  });
});
