import type { Localized } from "@/lib/i18n";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  ALL SITE PHOTOGRAPHY LIVES HERE.
 *
 *  These are temporary Unsplash placeholders. To use the hotel's real photos:
 *    1. Drop the files in /public/images/... (e.g. /public/images/hero/parroquia-sunset.jpg)
 *    2. Replace `src` with the public path: src: "/images/hero/parroquia-sunset.jpg"
 *    3. Update the `alt` text in both languages (describe what is in the photo).
 *  Every <Image> on the site uses `fill` + `object-cover`, so any size/ratio works.
 *  Once no Unsplash URL remains, delete `images.remotePatterns` in next.config.ts.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type MediaItem = { src: string; alt: Localized };

const unsplash = (id: string, width = 1800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`;

const img = (id: string, en: string, es: string, width?: number): MediaItem => ({
  src: unsplash(id, width),
  alt: { en, es },
});

export const media = {
  hero: img(
    "1585464231875-d9ef1f5ad396",
    "Colonial church towers glowing in the late afternoon light",
    "Torres de una iglesia colonial iluminadas por la luz de la tarde",
    2400,
  ),

  cappella: {
    dish: img("1529543544282-ea669407fca3", "Plated starter with a glass of red wine", "Entrada emplatada con una copa de vino tinto"),
    terrace: img("1517248135467-4c7edcad34c4", "Restaurant dining room set for dinner", "Comedor del restaurante listo para la cena"),
    pasta: img("1621996346565-e3dbc646d9a9", "Handmade pasta", "Pasta hecha a mano"),
    wine: img("1510812431401-41d2bd2722f3", "Glasses of red wine at the table", "Copas de vino tinto en la mesa"),
    violin: img("1465821185615-20b3c2fbf41b", "Violinist playing live music", "Violinista tocando música en vivo"),
  },

  menus: {
    dinner: img("1414235077428-338989a2e8c0", "Fine dining plate", "Platillo de alta cocina", 1200),
    wine: img("1506377247377-2a5b3b417ebb", "Red wine being poured", "Vino tinto servido en copa", 1200),
    cocktails: img("1514362545857-3bc16c4c7d1b", "Cocktail on the bar", "Cóctel en la barra", 1200),
    desserts: img("1488477181946-6428a0291777", "Italian dessert", "Postre italiano", 1200),
    special: img("1600891964092-4316c288032e", "Chef's special main course", "Plato fuerte especial del chef", 1200),
  },

  privateDinner: {
    main: img("1550966871-3ed3cdb5ed0c", "Table set for a private dinner with a view", "Mesa lista para una cena privada con vista"),
    detail: img("1551183053-bf91a1d81141", "Course from the tasting menu", "Tiempo del menú degustación", 1200),
  },

  welcome: {
    main: img("1512813195386-6cf811ad3542", "Papel picado over a historic Mexican street", "Papel picado sobre una calle histórica mexicana"),
    detail: img("1445019980597-93fa8acb246c", "Hotel interior with antique details", "Interior del hotel con detalles antiguos", 1200),
  },

  /** One image per suite, in the same order as data/suites.ts. */
  suites: [
    img("1582719478250-c89cae4dc85b", "Suite with king bed", "Suite con cama King", 1400),
    img("1590490360182-c33d57733427", "Suite bedroom with soft linens", "Recámara de suite con blancos suaves", 1400),
    img("1611892440504-42a792e24d32", "Suite with city view", "Suite con vista a la ciudad", 1400),
    img("1631049307264-da0ec9d70304", "Romantic suite with terrace", "Suite romántica con terraza", 1400),
    img("1618773928121-c32242e63f39", "Suite with antique furniture", "Suite con muebles antiguos", 1400),
    img("1595576508898-0ad5c879a061", "Bright suite with large windows", "Suite luminosa con grandes ventanas", 1400),
    img("1578683010236-d716f9a3f461", "Spacious suite with sitting area", "Suite amplia con sala", 1400),
  ],

  amenities: {
    restaurant: img("1559339352-11d035aa65de", "La Cappella dining room", "Comedor de La Cappella", 1200),
    roomService: img("1540189549336-e6e99c3679fe", "Breakfast served in the suite", "Desayuno servido en la suite", 1200),
    pool: img("1542314831-068cd1dbfeeb", "Pool at dusk", "Alberca al anochecer", 1200),
    concierge: img("1564501049412-61c2a3083791", "Hotel lounge and reception", "Lobby y recepción del hotel", 1200),
  },

  weddings: {
    main: img("1519741497674-611481863552", "Wedding ceremony", "Ceremonia de boda"),
    reception: img("1469371670807-013ccf25f16a", "Wedding reception tables", "Mesas de recepción de boda", 1200),
    couple: img("1537633552985-df8429e8048b", "Newlyweds at sunset", "Recién casados al atardecer", 1200),
    details: img("1465495976277-4387d4b0b4c6", "Wedding rings and flowers", "Anillos de boda y flores", 1200),
  },

  findUs: {
    sunset: img("1507525428034-b723cf961d3e", "The Pacific at sunset", "El Pacífico al atardecer", 2400),
  },
} satisfies Record<string, unknown>;

export type GalleryCategory = "hotel" | "suites" | "cappella" | "weddings" | "privateDinners";
export type GalleryItem = MediaItem & {
  category: GalleryCategory;
  /** Controls the tile shape in the masonry grid. */
  shape: "portrait" | "landscape" | "square";
};

const g = (
  id: string,
  category: GalleryCategory,
  shape: GalleryItem["shape"],
  en: string,
  es: string,
): GalleryItem => ({ ...img(id, en, es, 1600), category, shape });

export const gallery: GalleryItem[] = [
  g("1549294413-26f195200c16", "hotel", "portrait", "Pool framed by palms", "Alberca entre palmeras"),
  g("1414235077428-338989a2e8c0", "cappella", "square", "Signature dish at La Cappella", "Platillo insignia de La Cappella"),
  g("1582719478250-c89cae4dc85b", "suites", "landscape", "Suite with king bed", "Suite con cama King"),
  g("1519225421980-715cb0215aed", "weddings", "portrait", "Wedding couple", "Pareja de novios"),
  g("1533143708019-ea5cfa80213e", "privateDinners", "landscape", "Courses of the private tasting menu", "Tiempos del menú degustación privado"),
  g("1585464231875-d9ef1f5ad396", "hotel", "landscape", "Colonial architecture", "Arquitectura colonial"),
  g("1473093295043-cdd812d0e601", "cappella", "portrait", "Fresh pasta", "Pasta fresca"),
  g("1590490360182-c33d57733427", "suites", "portrait", "Suite bedroom", "Recámara de suite"),
  g("1511285560929-80b456fea0bc", "weddings", "landscape", "Wedding celebration", "Celebración de boda"),
  g("1529543544282-ea669407fca3", "privateDinners", "portrait", "Course with wine pairing", "Tiempo con maridaje"),
  g("1566073771259-6a8506099945", "hotel", "square", "Pool and terraces", "Alberca y terrazas"),
  g("1551024709-8f23befc6f87", "cappella", "square", "Cocktail at sunset", "Cóctel al atardecer"),
  g("1618773928121-c32242e63f39", "suites", "landscape", "Suite with antiques", "Suite con antigüedades"),
  g("1583939003579-730e3918a45a", "weddings", "portrait", "Bride and groom", "Novia y novio"),
  g("1510812431401-41d2bd2722f3", "privateDinners", "landscape", "Wine for two", "Vino para dos"),
  g("1563805042-7684c019e1cb", "cappella", "portrait", "Dessert", "Postre"),
  g("1606800052052-a08af7148866", "weddings", "square", "Wedding details", "Detalles de boda"),
  g("1631049307264-da0ec9d70304", "suites", "square", "Suite terrace", "Terraza de suite"),
];
