import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { getDictionary } from "@/i18n/dictionary";
import { pageMetadata } from "@/i18n/metadata";
import { getLocale } from "@/i18n/server";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getLocale(params);
  return pageMetadata(locale, "/terms", getDictionary(locale).legal.terms.meta);
}

export default async function TermsPage({ params }: Props) {
  const locale = await getLocale(params);
  const { legal } = getDictionary(locale);
  return <LegalPage eyebrow={legal.eyebrow} title={legal.terms.title} sections={legal.terms.sections} />;
}
