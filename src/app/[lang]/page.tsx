import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import ServicesGrid from "@/components/home/ServicesGrid";
import OutcomeMetrics from "@/components/home/OutcomeMetrics";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import ProcessFramework from "@/components/home/ProcessFramework";
import CTABanner from "@/components/home/CTABanner";
import { getDictionary } from "@/i18n/dictionary";
import { pageMetadata } from "@/i18n/metadata";
import { getLocale } from "@/i18n/server";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getLocale(params);
  return pageMetadata(locale, "/", { description: getDictionary(locale).home.meta.description });
}

export default async function HomePage({ params }: Props) {
  const locale = await getLocale(params);
  return (
    <>
      <Hero locale={locale} />
      <ServicesGrid locale={locale} />
      <OutcomeMetrics locale={locale} />
      <FeaturedProjects locale={locale} />
      <ProcessFramework locale={locale} />
      <CTABanner locale={locale} />
    </>
  );
}
