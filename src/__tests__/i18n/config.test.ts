import { describe, expect, it } from "vitest";
import { isLocale, localePath, stripLocale } from "@/i18n/config";

describe("localePath", () => {
  it("leaves English paths unchanged so existing URLs keep working", () => {
    expect(localePath("en", "/")).toBe("/");
    expect(localePath("en", "/offers")).toBe("/offers");
    expect(localePath("en", "/insights/ai-policy-fragmented-world-dec-2026")).toBe(
      "/insights/ai-policy-fragmented-world-dec-2026",
    );
  });

  it("prefixes Spanish paths with /es", () => {
    expect(localePath("es", "/")).toBe("/es");
    expect(localePath("es", "/offers")).toBe("/es/offers");
    expect(localePath("es", "/case-studies/urban-stone")).toBe("/es/case-studies/urban-stone");
  });

  it("passes external, mailto, and anchor links through", () => {
    expect(localePath("es", "https://cal.com/wayalabs")).toBe("https://cal.com/wayalabs");
    expect(localePath("es", "mailto:admin@wayalabs.com")).toBe("mailto:admin@wayalabs.com");
    expect(localePath("es", "#top")).toBe("#top");
  });
});

describe("stripLocale", () => {
  it("splits the Spanish prefix from the page path", () => {
    expect(stripLocale("/es")).toEqual({ locale: "es", path: "/" });
    expect(stripLocale("/es/about")).toEqual({ locale: "es", path: "/about" });
    expect(stripLocale("/es/insights/a-post")).toEqual({ locale: "es", path: "/insights/a-post" });
  });

  it("treats everything else as English", () => {
    expect(stripLocale("/")).toEqual({ locale: "en", path: "/" });
    expect(stripLocale("/about")).toEqual({ locale: "en", path: "/about" });
    expect(stripLocale("/espresso")).toEqual({ locale: "en", path: "/espresso" });
  });
});

describe("isLocale", () => {
  it("accepts only supported locales", () => {
    expect(isLocale("en")).toBe(true);
    expect(isLocale("es")).toBe(true);
    expect(isLocale("fr")).toBe(false);
    expect(isLocale(undefined)).toBe(false);
  });
});
