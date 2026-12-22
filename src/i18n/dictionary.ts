import type { Locale } from "./config";
import { about } from "./messages/about";
import { aiSolutions } from "./messages/aiSolutions";
import { caseStudies } from "./messages/caseStudies";
import { common } from "./messages/common";
import { contact } from "./messages/contact";
import { home } from "./messages/home";
import { insights } from "./messages/insights";
import { lab } from "./messages/lab";
import { legal } from "./messages/legal";
import { offers } from "./messages/offers";
import { processPage } from "./messages/process";

/**
 * Every section is authored as `{ en, es }` with `es: typeof en`, so a missing
 * or extra key in Spanish is a compile error. Import this from Server
 * Components only and pass slices to Client Components as props, so the other
 * language never ships to the browser.
 */
export const dictionaries = {
  en: {
    common: common.en,
    home: home.en,
    offers: offers.en,
    process: processPage.en,
    about: about.en,
    contact: contact.en,
    legal: legal.en,
    lab: lab.en,
    caseStudies: caseStudies.en,
    aiSolutions: aiSolutions.en,
    insights: insights.en,
  },
  es: {
    common: common.es,
    home: home.es,
    offers: offers.es,
    process: processPage.es,
    about: about.es,
    contact: contact.es,
    legal: legal.es,
    lab: lab.es,
    caseStudies: caseStudies.es,
    aiSolutions: aiSolutions.es,
    insights: insights.es,
  },
} as const;

export type Dictionary = (typeof dictionaries)["en"];

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
