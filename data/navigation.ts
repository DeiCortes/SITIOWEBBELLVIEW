import type { Dictionary } from "@/lib/i18n";

/** Main navigation: section anchors on the home page, labels from `nav.links`. */
export const mainNav: Array<{ href: `#${string}`; key: keyof Dictionary["nav"]["links"] }> = [
  { href: "#la-cappella", key: "laCappella" },
  { href: "#suites", key: "suites" },
  { href: "#private-dinners", key: "privateDinners" },
  { href: "#weddings", key: "weddings" },
  { href: "#gallery", key: "gallery" },
  { href: "#gifts", key: "gifts" },
  { href: "#concierge", key: "concierge" },
];
