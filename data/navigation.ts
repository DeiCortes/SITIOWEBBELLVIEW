import type { Dictionary, Locale } from "@/lib/i18n";

/**
 * Main navigation, labels from `nav.links`.
 * `href` is appended to the locale prefix: "/la-cappella" is its own page, "#suites" is a section
 * of the home page (so "/en#suites" also works from /en/la-cappella).
 */
export const mainNav: Array<{ href: `/${string}` | `#${string}`; key: keyof Dictionary["nav"]["links"] }> = [
  { href: "/la-cappella", key: "laCappella" },
  { href: "#suites", key: "suites" },
  { href: "#private-dinners", key: "privateDinners" },
  { href: "#weddings", key: "weddings" },
  { href: "#gallery", key: "gallery" },
  { href: "#gifts", key: "gifts" },
  { href: "#concierge", key: "concierge" },
];

export const navHref = (href: string, lang: Locale) => `/${lang}${href}`;

/** Path of the dedicated restaurant page. */
export const cappellaPath = (lang: Locale) => `/${lang}/la-cappella`;
