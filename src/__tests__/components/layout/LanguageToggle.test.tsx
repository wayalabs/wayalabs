import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import LanguageToggle from "@/components/layout/LanguageToggle";

let pathname = "/about";

vi.mock("next/navigation", () => ({ usePathname: () => pathname }));
vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    onClick,
    hrefLang,
    lang,
    className,
    "aria-label": ariaLabel,
  }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a
      href={href}
      onClick={onClick}
      hrefLang={hrefLang}
      lang={lang}
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  ),
}));

describe("LanguageToggle", () => {
  beforeEach(() => {
    document.cookie = "wayalabs-lang=; path=/; max-age=0";
  });

  it("marks English as current and links ES to the Spanish version of the page", () => {
    pathname = "/about";
    render(<LanguageToggle locale="en" label="Language" switchTo="Switch language to" />);

    const nav = screen.getByRole("navigation", { name: "Language" });
    expect(nav.querySelector('[aria-current="true"]')?.textContent).toBe("EN");
    const es = screen.getByRole("link", { name: "Switch language to Español" });
    expect(es.textContent).toBe("ES");
    expect(es.getAttribute("href")).toBe("/es/about");
    expect(es.getAttribute("hreflang")).toBe("es-419");
  });

  it("marks Spanish as current and links EN back to the original URL", () => {
    pathname = "/es/insights/ai-policy-fragmented-world-dec-2026";
    render(<LanguageToggle locale="es" label="Idioma" switchTo="Cambiar el idioma a" />);

    expect(screen.getByRole("navigation", { name: "Idioma" })).toBeTruthy();
    const en = screen.getByRole("link", { name: "Cambiar el idioma a English" });
    expect(en.getAttribute("href")).toBe("/insights/ai-policy-fragmented-world-dec-2026");
    expect(screen.queryByRole("link", { name: /Español/ })).toBeNull();
  });

  it("maps the Spanish home to the English root", () => {
    pathname = "/es";
    render(<LanguageToggle locale="es" label="Idioma" switchTo="Cambiar el idioma a" />);
    expect(screen.getByRole("link", { name: /English/ }).getAttribute("href")).toBe("/");
  });

  it("remembers the choice in a cookie when a language is picked", () => {
    pathname = "/contact";
    render(<LanguageToggle locale="en" label="Language" switchTo="Switch language to" />);
    const link = screen.getByRole("link", { name: /Español/ });
    link.addEventListener("click", (event) => event.preventDefault());
    fireEvent.click(link);
    expect(document.cookie).toContain("wayalabs-lang=es");
  });
});
