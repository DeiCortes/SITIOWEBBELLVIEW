import { media, type MediaItem } from "@/data/media";
import type { Localized } from "@/lib/i18n";

/**
 * La Cappella menus shown in the menu modals.
 *
 * Two ways to publish a real menu:
 *  - `pdfUrl`: put the PDF in /public/menus/ and set e.g. "/menus/dinner-en.pdf" (or a full URL).
 *  - `externalUrl`: link to a menu hosted elsewhere (OpenTable, Google Drive, a menu platform...).
 * When either is set, the modal shows a button to open it. `items` is a short sample selection.
 * Item names are Italian (not translated); descriptions are localized.
 */
export type MenuKey = "dinner" | "wine" | "cocktails" | "desserts" | "special";

export type MenuItem = { name: string; description: Localized };
export type Menu = {
  image: MediaItem;
  pdfUrl?: Localized;
  externalUrl?: string;
  items: MenuItem[];
};

/** Real menus downloaded from the Wix site (same file for both languages). */
const pdf = (key: MenuKey): Localized => ({ en: `/menus/${key}.pdf`, es: `/menus/${key}.pdf` });

const item = (name: string, en: string, es: string): MenuItem => ({ name, description: { en, es } });

export const menuOrder: MenuKey[] = ["dinner", "wine", "cocktails", "desserts", "special"];

export const menus: Record<MenuKey, Menu> = {
  dinner: {
    image: media.menus.dinner,
    pdfUrl: pdf("dinner"),
    items: [
      item("Carpaccio di manzo", "Beef carpaccio, arugula, aged parmesan, lemon", "Carpaccio de res, arÃºgula, parmesano aÃ±ejo, limÃ³n"),
      item("Burrata e pomodorini", "Burrata, heirloom tomatoes, basil, olive oil", "Burrata, jitomates criollos, albahaca, aceite de oliva"),
      item("Risotto ai funghi", "Carnaroli rice, wild mushrooms, truffle butter", "Arroz carnaroli, hongos silvestres, mantequilla de trufa"),
      item("Tagliatelle al ragÃ¹", "Fresh egg pasta, slow-cooked ragÃ¹", "Pasta fresca al huevo, ragÃº cocinado lentamente"),
      item("Pesce del giorno", "Catch of the day from the bay, citrus and herbs", "Pesca del dÃ­a de la bahÃ­a, cÃ­tricos y hierbas"),
    ],
  },
  wine: {
    image: media.menus.wine,
    pdfUrl: pdf("wine"),
    items: [
      item("Prosecco Superiore", "Veneto, Italy Â· sparkling", "VÃ©neto, Italia Â· espumoso"),
      item("Chianti Classico", "Tuscany, Italy Â· red", "Toscana, Italia Â· tinto"),
      item("Barolo", "Piedmont, Italy Â· red", "Piamonte, Italia Â· tinto"),
      item("Valle de Guadalupe", "Baja California, Mexico Â· red blend", "Baja California, MÃ©xico Â· mezcla de tintos"),
    ],
  },
  cocktails: {
    image: media.menus.cocktails,
    pdfUrl: pdf("cocktails"),
    items: [
      item("Negroni", "Gin, Campari, sweet vermouth", "Ginebra, Campari, vermut rosso"),
      item("Aperol Spritz", "Aperol, prosecco, soda", "Aperol, prosecco, soda"),
      item("Bellini", "White peach, prosecco", "Durazno blanco, prosecco"),
      item("Espresso Martini", "Vodka, espresso, coffee liqueur", "Vodka, espresso, licor de cafÃ©"),
    ],
  },
  desserts: {
    image: media.menus.desserts,
    pdfUrl: pdf("desserts"),
    items: [
      item("TiramisÃ¹", "Mascarpone, espresso, cocoa", "Mascarpone, espresso, cacao"),
      item("Panna cotta", "Vanilla cream, seasonal fruit", "Crema de vainilla, fruta de temporada"),
      item("Cannoli siciliani", "Ricotta, pistachio, candied orange", "Ricotta, pistache, naranja confitada"),
      item("Affogato", "Gelato drowned in espresso", "Helado baÃ±ado en espresso"),
    ],
  },
  special: {
    image: media.menus.special,
    pdfUrl: pdf("special"),
    items: [
      item("Menu degustazione", "The chef's seasonal tasting menu, available on selected evenings", "MenÃº degustaciÃ³n de temporada del chef, disponible en noches seleccionadas"),
      item("Abbinamento vini", "Optional wine pairing for each course", "Maridaje opcional para cada tiempo"),
    ],
  },
};
