import { beforeAll, describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
import { dictionaries } from "@/i18n/dictionary";
import { locales, type Locale } from "@/i18n/config";
import { caseStudies } from "@/lib/data/case-studies";
import { insightPosts } from "@/lib/data/insights";

vi.mock("next/link", () => ({
  default: ({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) => (
    <a href={href} className={className}>
      {children}
    </a>
  ),
}));
vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("NEXT_NOT_FOUND");
  },
  usePathname: () => "/",
}));
vi.mock("next/image", () => ({
  // eslint-disable-next-line @next/next/no-img-element
  default: ({ src, alt }: { src: string; alt: string }) => <img src={src} alt={alt} />,
}));

/** Dollar amounts, currency codes, structured-data price fields, and the old discovery-credit terms. */
const PRICE_PATTERN =
  /\$\s?\d|\bUSD\b|priceCurrency|lowPrice|highPrice|"price"|\b1,200\b|\b10,000\b|\b18,000\b|\b7,000\b|\b14,000\b|credited in full|credit(?:ed)? .*60 days|60 days|60 días/i;

/** Pages type their own route params; the table below supplies them per page. */
type PageProps = { params: Promise<never> };
type PageModule = {
  default: (props: PageProps) => Promise<React.ReactElement> | React.ReactElement;
  generateMetadata?: (props: PageProps) => Promise<unknown>;
};

const propsFor = (params: Record<string, string>) => ({ params: Promise.resolve(params) }) as unknown as PageProps;

const bodylessPosts = insightPosts.filter((post) => !post.body).map((post) => post.slug);

const pages: { name: string; load: () => Promise<PageModule>; extra?: Record<string, string>[] }[] = [
  { name: "home", load: () => import("@/app/[lang]/page") },
  { name: "offers", load: () => import("@/app/[lang]/offers/page") },
  { name: "process", load: () => import("@/app/[lang]/process/page") },
  { name: "about", load: () => import("@/app/[lang]/about/page") },
  { name: "contact", load: () => import("@/app/[lang]/contact/page") },
  { name: "terms", load: () => import("@/app/[lang]/terms/page") },
  { name: "privacy", load: () => import("@/app/[lang]/privacy/page") },
  { name: "case-studies", load: () => import("@/app/[lang]/case-studies/page") },
  { name: "ai-solutions", load: () => import("@/app/[lang]/ai-solutions/page") },
  { name: "ai-solutions/chatbots", load: () => import("@/app/[lang]/ai-solutions/chatbots/page") },
  { name: "ai-solutions/agents", load: () => import("@/app/[lang]/ai-solutions/agents/page") },
  { name: "ai-solutions/integrations", load: () => import("@/app/[lang]/ai-solutions/integrations/page") },
  { name: "insights", load: () => import("@/app/[lang]/insights/page") },
  { name: "lab/ceo-agent", load: () => import("@/app/[lang]/lab/ceo-agent/page") },
  {
    name: "case-studies/[slug]",
    load: () => import("@/app/[lang]/case-studies/[slug]/page"),
    extra: caseStudies.map((study) => ({ slug: study.id })),
  },
  {
    name: "insights/[slug] (article text in the page's own language)",
    load: () => import("@/app/[lang]/insights/[slug]/page"),
    extra: bodylessPosts.map((slug) => ({ slug })),
  },
];

beforeAll(() => {
  vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(() => Promise.resolve());
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );
});

describe("no published Wayalabs service prices", () => {
  it.each(locales)("dictionary copy (%s) has no dollar prices or credit terms", (locale: Locale) => {
    expect(JSON.stringify(dictionaries[locale])).not.toMatch(PRICE_PATTERN);
  });

  describe.each(locales)("rendered pages (%s)", (locale) => {
    it.each(pages)("$name renders without prices, in metadata or markup", async ({ load, extra }) => {
      const mod = await load();
      for (const params of extra ?? [{}]) {
        const props = propsFor({ lang: locale, ...params });
        const meta = await mod.generateMetadata?.(props);
        expect(JSON.stringify(meta ?? {})).not.toMatch(PRICE_PATTERN);
        const { container, unmount } = render(await mod.default(props));
        expect(container.innerHTML, `${locale} ${JSON.stringify(params)}`).not.toMatch(PRICE_PATTERN);
        unmount();
      }
    });
  });

  it("offers structured data carries no price fields and points at the localized URL", async () => {
    const mod = await import("@/app/[lang]/offers/page");
    for (const locale of locales) {
      const { container } = render(await mod.default(propsFor({ lang: locale })));
      const script = container.querySelector('script[type="application/ld+json"]');
      const data = JSON.parse(script?.textContent ?? "{}");
      expect(data.itemListElement).toHaveLength(3);
      for (const entry of data.itemListElement) {
        expect(entry.item["@type"]).toBe("Offer");
        expect(entry.item).not.toHaveProperty("price");
        expect(entry.item).not.toHaveProperty("priceCurrency");
        expect(entry.item).not.toHaveProperty("lowPrice");
      }
      expect(data.url).toBe(locale === "en" ? "https://wayalabs.com/offers" : "https://wayalabs.com/es/offers");
    }
  });

  it("offers page sends visitors to the inquiry form instead of showing a price", async () => {
    const mod = await import("@/app/[lang]/offers/page");
    for (const locale of locales) {
      const { container } = render(await mod.default(propsFor({ lang: locale })));
      const { quoteOnInquiry, requestPricing } = dictionaries[locale].common.pricing;
      expect(container.textContent).toContain(quoteOnInquiry);
      const contactHref = locale === "en" ? "/contact" : "/es/contact";
      const links = [...container.querySelectorAll("a")].filter((a) => a.textContent?.includes(requestPricing));
      expect(links.length).toBeGreaterThanOrEqual(3);
      for (const link of links) expect(link.getAttribute("href")).toBe(contactHref);
    }
  });
});
