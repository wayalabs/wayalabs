import { notFound } from "next/navigation";
import { isLocale, type Locale } from "./config";

/** Resolve and validate the `[lang]` route param (unknown values render the 404). */
export async function getLocale(params: Promise<{ lang: string }>): Promise<Locale> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return lang;
}
