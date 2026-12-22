import type { Metadata } from "next";
import CeoScenarioSampler from "@/components/ceo/CeoScenarioSampler";
import { getDictionary } from "@/i18n/dictionary";
import { pageMetadata } from "@/i18n/metadata";
import { getLocale } from "@/i18n/server";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getLocale(params);
  return pageMetadata(locale, "/lab/ceo-agent", getDictionary(locale).lab.meta);
}

export default async function CeoAgentSamplePage({ params }: Props) {
  const locale = await getLocale(params);
  return <CeoScenarioSampler locale={locale} t={getDictionary(locale).lab.sampler} />;
}
