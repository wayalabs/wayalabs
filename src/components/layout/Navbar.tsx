"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { CAL_BOOKING_URL } from "@/lib/booking";
import { showOffersInNavigation } from "@/lib/site";
import { localePath, stripLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import LanguageToggle from "@/components/layout/LanguageToggle";

type Props = { locale: Locale; t: Dictionary["common"]["nav"] };

export default function Navbar({ locale, t }: Props) {
  const [open, setOpen] = useState(false);
  const pathname = stripLocale(usePathname()).path;
  const navLinks = [
    { href: "/ai-solutions", label: t.aiSolutions },
    ...(showOffersInNavigation ? [{ href: "/offers", label: t.offers }] : []),
    { href: "/case-studies", label: t.caseStudies },
    { href: "/process", label: t.process },
    { href: "/about", label: t.about },
    { href: "/insights", label: t.insights },
    { href: "/contact", label: t.contact },
  ].map((link) => ({ ...link, to: localePath(locale, link.href) }));
  const toggle = (
    <LanguageToggle locale={locale} label={t.languageLabel} switchTo={t.switchTo} />
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href={localePath(locale, "/")} className="flex items-center gap-2 group">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logos/wayalabs-mark-nav.png"
              alt={t.logoAlt}
              width={168}
              height={106}
              decoding="async"
              className="h-7 w-auto shrink-0"
            />
          <span className="font-semibold text-[var(--foreground)] tracking-tight">
            Wayalabs
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label={t.primaryLabel}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.to}
              aria-current={pathname.startsWith(link.href) ? "page" : undefined}
              className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors aria-[current=page]:text-[var(--foreground)]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          {toggle}
          <ButtonLink href={CAL_BOOKING_URL} target="_blank" rel="noopener noreferrer" size="sm" variant="primary">
            {t.bookDiscovery}
          </ButtonLink>
        </div>

        {/* Mobile toggle */}
        <div className="md:hidden flex items-center gap-3">
          {toggle}
          <button
            onClick={() => setOpen(!open)}
            className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
            aria-label={t.toggleMenu}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-[var(--border)] bg-[var(--background)] px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.to}
              onClick={() => setOpen(false)}
              aria-current={pathname.startsWith(link.href) ? "page" : undefined}
              className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors py-1 aria-[current=page]:text-[var(--foreground)]"
            >
              {link.label}
            </Link>
          ))}
          <ButtonLink
            href={CAL_BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            size="sm"
            variant="primary"
            className="mt-2"
          >
            {t.bookDiscovery}
          </ButtonLink>
        </div>
      )}
    </header>
  );
}
