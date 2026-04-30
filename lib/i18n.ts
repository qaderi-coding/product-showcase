import en from "@/locales/en.json";
import ps from "@/locales/ps.json";
import fa from "@/locales/fa.json";

export type Locale = "en" | "ps" | "fa";

export const locales: Locale[] = ["en", "ps", "fa"];
export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  ps: "پښتو",
  fa: "دری",
};

export const rtlLocales: Locale[] = ["ps", "fa"];

const translations = { en, ps, fa };

export type Translations = typeof en;

export function getTranslations(locale: Locale): Translations {
  return translations[locale] ?? translations.en;
}

export function isRTL(locale: Locale): boolean {
  return rtlLocales.includes(locale);
}
