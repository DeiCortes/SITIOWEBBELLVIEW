import { cappellaMenus, menuOrder, type Dish, type MenuKey } from "@/data/cappella-menus";
import { media, type MediaItem } from "@/data/media";
import type { Localized } from "@/lib/i18n";

/**
 * Home-page menu modals: a short preview of each menu (the first dishes of the real menus in
 * data/cappella-menus.ts) plus a button to the full PDF. The full menus live on /la-cappella.
 *
 *  - `pdfUrl`: PDF in /public/menus/ (same file for both languages today).
 *  - `externalUrl`: link to a menu hosted elsewhere.
 */
export { menuOrder, type MenuKey };

export type MenuItem = { name: string; description: Localized };
export type Menu = {
  image: MediaItem;
  pdfUrl?: Localized;
  externalUrl?: string;
  items: MenuItem[];
};

export const menuPdf = (key: MenuKey): Localized => ({ en: `/menus/${key}.pdf`, es: `/menus/${key}.pdf` });

const preview = (key: MenuKey, count = 4): MenuItem[] =>
  cappellaMenus[key].sections
    .flatMap((section) => section.items)
    .filter((dish): dish is Dish & { description: Localized } => Boolean(dish.description))
    .slice(0, count)
    .map(({ name, description }) => ({ name, description }));

export const menus: Record<MenuKey, Menu> = {
  dinner: { image: media.menus.dinner, pdfUrl: menuPdf("dinner"), items: preview("dinner", 5) },
  wine: { image: media.menus.wine, pdfUrl: menuPdf("wine"), items: preview("wine") },
  cocktails: { image: media.menus.cocktails, pdfUrl: menuPdf("cocktails"), items: preview("cocktails") },
  desserts: { image: media.menus.desserts, pdfUrl: menuPdf("desserts"), items: preview("desserts") },
  special: { image: media.menus.special, pdfUrl: menuPdf("special"), items: preview("special", 3) },
};
