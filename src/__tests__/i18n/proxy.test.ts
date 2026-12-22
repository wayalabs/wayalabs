// @vitest-environment node
import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { proxy, config } from "@/proxy";

function run(path: string, init: { cookie?: string; method?: string } = {}) {
  const headers = new Headers();
  if (init.cookie) headers.set("cookie", init.cookie);
  return proxy(new NextRequest(`https://wayalabs.com${path}`, { headers, method: init.method }));
}

const rewriteTarget = (res: Response) => res.headers.get("x-middleware-rewrite");

describe("language proxy", () => {
  it("serves English on the original unprefixed URLs via an internal rewrite", () => {
    expect(rewriteTarget(run("/"))).toBe("https://wayalabs.com/en");
    expect(rewriteTarget(run("/offers"))).toBe("https://wayalabs.com/en/offers");
    expect(rewriteTarget(run("/insights/ai-policy-fragmented-world-dec-2026"))).toBe(
      "https://wayalabs.com/en/insights/ai-policy-fragmented-world-dec-2026",
    );
  });

  it("lets /es routes through untouched", () => {
    const res = run("/es/offers");
    expect(rewriteTarget(res)).toBeNull();
    expect(res.status).toBe(200);
  });

  it("canonicalizes an explicit /en prefix back to the original URL", () => {
    const res = run("/en/about");
    expect(res.status).toBe(308);
    expect(res.headers.get("location")).toBe("https://wayalabs.com/about");
    expect(run("/en").headers.get("location")).toBe("https://wayalabs.com/");
  });

  it("sends visitors who chose Spanish to the Spanish version of English URLs", () => {
    const home = run("/", { cookie: "wayalabs-lang=es" });
    expect(home.status).toBe(307);
    expect(home.headers.get("location")).toBe("https://wayalabs.com/es");
    const page = run("/contact", { cookie: "wayalabs-lang=es" });
    expect(page.headers.get("location")).toBe("https://wayalabs.com/es/contact");
  });

  it("keeps English for an English cookie, an unknown cookie, or no cookie", () => {
    expect(rewriteTarget(run("/about", { cookie: "wayalabs-lang=en" }))).toBe("https://wayalabs.com/en/about");
    expect(rewriteTarget(run("/about", { cookie: "wayalabs-lang=fr" }))).toBe("https://wayalabs.com/en/about");
  });

  it("does not redirect non-GET requests", () => {
    const res = run("/contact", { cookie: "wayalabs-lang=es", method: "POST" });
    expect(res.status).toBe(200);
    expect(rewriteTarget(res)).toBe("https://wayalabs.com/en/contact");
  });

  it("skips API routes, Next internals, and static files", () => {
    const matcher = new RegExp(`^${config.matcher[0]}$`);
    expect(matcher.test("/api/contact")).toBe(false);
    expect(matcher.test("/_next/static/chunk.js")).toBe(false);
    expect(matcher.test("/sitemap.xml")).toBe(false);
    expect(matcher.test("/robots.txt")).toBe(false);
    expect(matcher.test("/logos/wayalabs-mark.png")).toBe(false);
    expect(matcher.test("/offers")).toBe(true);
    expect(matcher.test("/es/offers")).toBe(true);
  });
});
