import { en, type Dictionary } from "@/locales/en";
import { es } from "@/locales/es";

export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** A string available in every locale (used by data files such as media.ts and menus.ts). */
export type Localized = Record<Locale, string>;

export type { Dictionary };

const dictionaries: Record<Locale, Dictionary> = { en, es };

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Replaces `{key}` placeholders: fmt("{n} guests", { n: 2 }) → "2 guests". */
export function fmt(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in vars ? String(vars[key]) : match,
  );
}

/** Open Graph / html `lang` tags per locale. */
export const localeTags: Record<Locale, string> = { en: "en_US", es: "es_MX" };
