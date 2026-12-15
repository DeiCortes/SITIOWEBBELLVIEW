import type { Localized } from "@/lib/i18n";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  ALL SITE PHOTOGRAPHY AND VIDEO LIVES HERE. Local files only (public/).
 *
 *  Folders:
 *    public/images/hero/        Hero poster (video fallback)
 *    public/images/hotel/       Hotel, terraces, pool, views
 *    public/images/lacappella/  Restaurant, dishes, menus, private dinners
 *    public/images/suites/      suite-1.jpg … suite-7.jpg
 *    public/images/weddings/    Weddings
 *    public/images/gallery/     Extra gallery photos (gallery-01.jpg …)
 *
 *  To add a real photo: copy it into the folder with the file name listed below
 *  (or change `src` here) and update the `alt` text in both languages.
 *  Files marked ✓ already exist (stills taken from /video/hero.mov).
 *  Any missing file shows an elegant "pending photo" placeholder with its path,
 *  so you always know which file goes where (components/ui/Photo.tsx).
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type MediaItem = { src: string; alt: Localized };

const img = (src: string, en: string, es: string): MediaItem => ({ src: `/images/${src}`, alt: { en, es } });

export const media = {
  hero: {
    /** H.264 MP4 (converted from hero.mov, which uses HEVC and does not play in Chrome/Firefox on Windows). */
    video: "/video/hero.mp4",
    poster: img(
      "hero/hero-aerial.jpg", // ✓
      "Aerial view of BellView and Gringo Gulch at sunset, with the Parroquia's tiled dome",
      "Vista aérea de BellView y Gringo Gulch al atardecer, con la cúpula de azulejos de la Parroquia",
    ),
  },

  cappella: {
    dish: img(
      "lacappella/terrace-sunset.jpg", // ✓
      "La Cappella's frescoed dining room with arches open to the Parroquia at sunset",
      "Comedor de La Cappella con frescos y arcos abiertos a la Parroquia al atardecer",
    ),
    terrace: img(
      "lacappella/dining-room.jpg", // ✓
      "La Cappella dining room with sacred art",
      "Comedor de La Cappella con arte sacro",
    ),
    violin: img(
      "lacappella/violin.jpg", // ✓
      "Live violinist at sunset on the La Cappella terrace",
      "Violinista en vivo al atardecer en la terraza de La Cappella",
    ),
    pasta: img("lacappella/dish.jpg", "Signature dish at La Cappella", "Platillo insignia de La Cappella"),
    wine: img(
      "lacappella/sunset-table.jpg", // ✓
      "Table by the window facing the Parroquia at sunset",
      "Mesa junto a la ventana frente a la Parroquia al atardecer",
    ),
  },

  menus: {
    dinner: img("lacappella/menu-dinner.jpg", "Dish from the dinner menu", "Platillo del menú de cena"),
    wine: img("lacappella/menu-wine.jpg", "Wine selection", "Selección de vinos"),
    cocktails: img("lacappella/menu-cocktails.jpg", "Cocktail at La Cappella", "Cóctel en La Cappella"),
    desserts: img("lacappella/menu-desserts.jpg", "Dessert at La Cappella", "Postre en La Cappella"),
    special: img("lacappella/menu-special.jpg", "Chef's special menu", "Menú especial del chef"),
  },

  privateDinner: {
    main: img(
      "lacappella/private-dinner.jpg", // ✓
      "Private terrace table with rose petals as wine is poured at sunset",
      "Mesa privada en terraza con pétalos de rosa mientras se sirve el vino al atardecer",
    ),
    detail: img(
      "lacappella/private-dinner-detail.jpg", // ✓
      "Table set before the Parroquia's crown at sunset",
      "Mesa montada frente a la corona de la Parroquia al atardecer",
    ),
  },

  welcome: {
    main: img(
      "hotel/terrace.jpg", // ✓
      "BellView's arched terraces and pool above the old town",
      "Terrazas con arcos y alberca de BellView sobre el centro histórico",
    ),
    detail: img(
      "hotel/balcony.jpg", // ✓
      "Wrought-iron balcony and fountain beneath the bell gable",
      "Balcón de hierro forjado y fuente bajo la espadaña",
    ),
  },

  /** One image per suite, in the same order as data/suites.ts. */
  suites: [1, 2, 3, 4, 5, 6, 7].map((n) =>
    img(`suites/suite-${n}.jpg`, `Suite ${n} with king bed`, `Suite ${n} con cama King`),
  ),

  amenities: {
    restaurant: img(
      "lacappella/terrace-sunset.jpg", // ✓
      "La Cappella at sunset",
      "La Cappella al atardecer",
    ),
    roomService: img("hotel/room-service.jpg", "Breakfast served in the suite", "Desayuno servido en la suite"),
    pool: img("hotel/pool.jpg", "Pool facing the cathedral", "Alberca frente a la catedral"),
    concierge: img("hotel/concierge.jpg", "BellView concierge", "Concierge de BellView"),
  },

  weddings: {
    main: img("weddings/ceremony.jpg", "Wedding ceremony on the terrace", "Ceremonia de boda en la terraza"),
    reception: img("weddings/reception.jpg", "Wedding reception", "Recepción de boda"),
    couple: img("weddings/couple.jpg", "Newlyweds at sunset", "Recién casados al atardecer"),
    details: img("weddings/details.jpg", "Wedding details", "Detalles de boda"),
  },

  findUs: {
    sunset: img(
      "hotel/sunset.jpg", // ✓
      "The Parroquia's crown against the setting sun over Puerto Vallarta",
      "La corona de la Parroquia contra el sol poniente sobre Puerto Vallarta",
    ),
  },
} satisfies Record<string, unknown>;

export type GalleryCategory = "hotel" | "suites" | "cappella" | "weddings" | "privateDinners";
export type GalleryItem = MediaItem & {
  category: GalleryCategory;
  /** Controls the tile shape in the masonry grid. */
  shape: "portrait" | "landscape" | "square";
};

const g = (item: MediaItem, category: GalleryCategory, shape: GalleryItem["shape"]): GalleryItem => ({
  ...item,
  category,
  shape,
});

/** Gallery: real stills first, then gallery/gallery-XX.jpg slots waiting for photos. */
export const gallery: GalleryItem[] = [
  g(media.hero.poster, "hotel", "landscape"),
  g(media.cappella.violin, "cappella", "portrait"),
  g(media.privateDinner.main, "privateDinners", "square"),
  g(media.welcome.main, "hotel", "landscape"),
  g(media.cappella.dish, "cappella", "landscape"),
  g(img("hotel/parroquia-night.jpg", "The Parroquia lit up at dusk", "La Parroquia iluminada al anochecer"), "hotel", "portrait"), // ✓
  g(media.privateDinner.detail, "privateDinners", "portrait"),
  g(media.cappella.terrace, "cappella", "landscape"),
  g(media.welcome.detail, "hotel", "portrait"),
  g(media.cappella.wine, "cappella", "portrait"),
  g(media.findUs.sunset, "hotel", "landscape"),
  g(img("gallery/gallery-01.jpg", "Suite interior", "Interior de suite"), "suites", "landscape"),
  g(img("gallery/gallery-02.jpg", "Suite details", "Detalles de suite"), "suites", "portrait"),
  g(img("gallery/gallery-03.jpg", "Suite view", "Vista desde una suite"), "suites", "square"),
  g(img("gallery/gallery-04.jpg", "Wedding on the terrace", "Boda en la terraza"), "weddings", "portrait"),
  g(img("gallery/gallery-05.jpg", "Wedding celebration", "Celebración de boda"), "weddings", "landscape"),
  g(img("gallery/gallery-06.jpg", "Wedding table", "Mesa de boda"), "weddings", "square"),
  g(img("gallery/gallery-07.jpg", "Private dinner setting", "Montaje de cena privada"), "privateDinners", "landscape"),
];
