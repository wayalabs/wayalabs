import { redirect } from "next/navigation";
import { isLocale, localePath, defaultLocale } from "@/i18n/config";

/** Legacy URL. Commercial ladder lives on /offers. */
export default async function ServicesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  redirect(localePath(isLocale(lang) ? lang : defaultLocale, "/offers"));
}
