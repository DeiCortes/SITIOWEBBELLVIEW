import type { Localized } from "@/lib/i18n";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  ALL SITE PHOTOGRAPHY AND VIDEO LIVES HERE. Local files only (public/).
 *
 *  Folders:
 *    public/images/hero/        Hero poster (video fallback), still from /video/hero.mov
 *    public/images/hotel/       Hotel, terraces, pool, views, services
 *    public/images/lacappella/  Restaurant, dishes, menus, private dinners (pd-*)
 *    public/images/suites/      suite-1.jpg … suite-7.jpg (+ suite-extra-*)
 *    public/images/weddings/    Weddings and events
 *    public/images/gallery/     Free slot for gallery-only photos
 *
 *  Origin: the photos were downloaded at original resolution from the current Wix site
 *  (static.wixstatic.com, transform parameters removed) and, where Wix had none, from the
 *  previous prototype (bellview-production.up.railway.app). All were re-encoded to JPG,
 *  max 2400 px on the long edge, without EXIF.
 *
 *  To change a photo: replace the file (same name) or change `src` here, and update the
 *  `alt` text in both languages. A missing file shows a "pending photo" placeholder with
 *  its path (components/ui/Photo.tsx).
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type MediaItem = { src: string; alt: Localized };

const img = (src: string, en: string, es: string): MediaItem => ({ src: `/images/${src}`, alt: { en, es } });

export const media = {
  hero: {
    /** H.264 MP4 (converted from hero.mov, which uses HEVC and does not play in Chrome/Firefox on Windows). */
    video: "/video/hero.mp4",
    poster: img(
      "hero/hero-aerial.jpg",
      "Aerial view of BellView and Gringo Gulch at sunset, with the Parroquia's tiled dome",
      "Vista aérea de BellView y Gringo Gulch al atardecer, con la cúpula de azulejos de la Parroquia",
    ),
  },

  cappella: {
    dish: img(
      "lacappella/arches.jpg",
      "La Cappella's arched dining room open to the Parroquia at sunset",
      "Comedor de La Cappella con arcos abiertos a la Parroquia al atardecer",
    ),
    terrace: img(
      "lacappella/salon.jpg",
      "La Cappella's frescoed salon with crystal chandeliers",
      "Salón de La Cappella con frescos y candiles de cristal",
    ),
    violin: img(
      "lacappella/violinists.jpg",
      "Live violinists at sunset on the La Cappella terrace",
      "Violinistas en vivo al atardecer en la terraza de La Cappella",
    ),
    pasta: img(
      "lacappella/menu-dinner.jpg",
      "Grilled octopus, one of La Cappella's signature dishes",
      "Pulpo a la parrilla, uno de los platillos insignia de La Cappella",
    ),
    wine: img(
      "lacappella/pd-window.jpg",
      "Candlelit table by the window facing the Parroquia at sunset",
      "Mesa a la luz de las velas junto a la ventana frente a la Parroquia al atardecer",
    ),
  },

  menus: {
    dinner: img("lacappella/menu-dinner.jpg", "Grilled octopus from the dinner menu", "Pulpo a la parrilla del menú de cena"),
    wine: img("lacappella/menu-wine.jpg", "A glass of white wine being poured", "Copa de vino blanco al servirse"),
    cocktails: img("lacappella/menu-cocktails.jpg", "Classic martini at the La Cappella bar", "Martini clásico en el bar de La Cappella"),
    desserts: img("lacappella/menu-desserts.jpg", "Signature dessert at La Cappella", "Postre insignia de La Cappella"),
    special: img("lacappella/menu-special.jpg", "Slow-braised short rib from the special menu", "Costilla en cocción lenta del menú especial"),
  },

  privateDinner: {
    main: img(
      "lacappella/pd-proposal.jpg",
      "Marriage proposal on a private terrace with rose petals and the Parroquia behind",
      "Propuesta de matrimonio en una terraza privada con pétalos de rosa y la Parroquia al fondo",
    ),
    detail: img(
      "lacappella/pd-aisle.jpg",
      "Red carpet and rose petals leading to the Parroquia's crown",
      "Alfombra roja y pétalos de rosa hacia la corona de la Parroquia",
    ),
  },

  welcome: {
    main: img(
      "hotel/dome-view.jpg",
      "BellView's rooftop pool facing the Parroquia's tiled dome and the bay",
      "Alberca en la azotea de BellView frente a la cúpula de azulejos de la Parroquia y la bahía",
    ),
    detail: img(
      "hotel/bougainvillea-entrance.jpg",
      "Bougainvillea arch at the hotel's entrance stairway",
      "Arco de buganvilias en la escalinata de entrada del hotel",
    ),
  },

  /** One image per suite, in the same order as data/suites.ts. */
  suites: [
    img("suites/suite-1.jpg", "Suite with canopy bed and a table set for two", "Suite con cama con dosel y mesa para dos"),
    img("suites/suite-2.jpg", "Suite with hand-carved king bed and beamed ceiling", "Suite con cama King tallada a mano y techo de vigas"),
    img("suites/suite-3.jpg", "Suite with carved bed, antique armoire and terracotta floors", "Suite con cama tallada, ropero antiguo y piso de barro"),
    img("suites/suite-4.jpg", "Suite with carved headboard and colonial sconces", "Suite con cabecera tallada y arbotantes coloniales"),
    img("suites/suite-5.jpg", "Bright suite with king bed and navy accents", "Suite luminosa con cama King y detalles azul marino"),
    img("suites/suite-6.jpg", "Suite with king bed, golden accents and a sun mirror", "Suite con cama King, detalles dorados y espejo de sol"),
    img("suites/suite-7.jpg", "Suite prepared with rose petals for a celebration", "Suite preparada con pétalos de rosa para una celebración"),
  ],

  amenities: {
    restaurant: img(
      "lacappella/terrace-dinner.jpg",
      "Dinner under the arches of La Cappella at sunset",
      "Cena bajo los arcos de La Cappella al atardecer",
    ),
    roomService: img(
      "hotel/room-service.jpg",
      "Breakfast served by the Virgin of Guadalupe tile niche",
      "Desayuno servido junto al nicho de azulejo de la Virgen de Guadalupe",
    ),
    pool: img("hotel/pool.jpg", "Rooftop pool with sun loungers and bay views", "Alberca en la azotea con camastros y vista a la bahía"),
    concierge: img(
      "hotel/concierge.jpg",
      "Whale-watching excursion in the Bay of Banderas, arranged by our concierge",
      "Avistamiento de ballenas en la Bahía de Banderas, organizado por nuestro concierge",
    ),
  },

  weddings: {
    main: img("weddings/ceremony.jpg", "Bride walking down the aisle beneath the arches", "Novia caminando hacia el altar bajo los arcos"),
    reception: img("weddings/reception.jpg", "Wedding reception under the arches at night", "Recepción de boda bajo los arcos por la noche"),
    couple: img("weddings/couple.jpg", "Newlyweds on the terrace with the Parroquia behind", "Recién casados en la terraza con la Parroquia al fondo"),
    details: img("weddings/details.jpg", "Wedding table setting with crystal and candles", "Montaje de mesa de boda con cristalería y velas"),
  },

  findUs: {
    sunset: img(
      "hotel/parroquia-sunset.jpg",
      "The Parroquia's crown and tiled dome against the setting sun over Puerto Vallarta",
      "La corona y la cúpula de azulejos de la Parroquia contra el sol poniente sobre Puerto Vallarta",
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

/** /la-cappella page: hero image. */
export const cappellaHero = img(
  "lacappella/arches-sunset.jpg",
  "Diners under La Cappella's arches at golden hour, facing the crown of the Guadalupe church",
  "Comensales bajo los arcos de La Cappella en la hora dorada, frente a la corona de la Parroquia de Guadalupe",
);

/** /la-cappella page: dishes, cocktails, terrace and live violin. */
export const cappellaGallery: GalleryItem[] = [
  g(media.menus.dinner, "cappella", "portrait"),
  g(img("lacappella/violinists-arches.jpg", "Violin quartet playing at sunset", "Cuarteto de violines tocando al atardecer"), "cappella", "landscape"),
  g(media.cappella.dish, "cappella", "landscape"),
  g(media.menus.cocktails, "cappella", "portrait"),
  g(img("lacappella/terrace-dome.jpg", "Terrace tables beside the Parroquia's dome", "Mesas en la terraza junto a la cúpula de la Parroquia"), "cappella", "landscape"),
  g(media.menus.desserts, "cappella", "portrait"),
  g(media.cappella.violin, "cappella", "landscape"),
  g(img("lacappella/sommelier.jpg", "Wine service at La Cappella", "Servicio de vino en La Cappella"), "cappella", "landscape"),
  g(media.menus.special, "cappella", "portrait"),
  g(img("lacappella/sunset-diners.jpg", "Couples dining at sunset over the old town", "Parejas cenando al atardecer sobre el centro histórico"), "cappella", "square"),
  g(media.cappella.terrace, "cappella", "landscape"),
  g(media.menus.wine, "cappella", "square"),
  g(img("lacappella/hostess.jpg", "Welcome at the La Cappella terrace", "Bienvenida en la terraza de La Cappella"), "cappella", "landscape"),
  g(media.amenities.restaurant, "cappella", "landscape"),
];

/** Gallery, interleaved by category so the "All" view stays varied. */
export const gallery: GalleryItem[] = [
  g(media.findUs.sunset, "hotel", "landscape"),
  g(media.cappella.violin, "cappella", "square"),
  g(media.suites[0], "suites", "landscape"),
  g(img("weddings/chapel.jpg", "Chapel set for a ceremony", "Capilla montada para una ceremonia"), "weddings", "portrait"),
  g(img("lacappella/pd-roses.jpg", "Private table with red roses and candles", "Mesa privada con rosas rojas y velas"), "privateDinners", "landscape"),
  g(img("hotel/pool-dusk.jpg", "Rooftop pool at dusk with the Parroquia silhouetted", "Alberca en la azotea al anochecer con la silueta de la Parroquia"), "hotel", "square"),
  g(img("lacappella/arches-sunset.jpg", "Diners under the arches at golden hour", "Comensales bajo los arcos en la hora dorada"), "cappella", "landscape"),
  g(img("weddings/salon-banquet.jpg", "Banquet in the hotel's colonial salon", "Banquete en el salón colonial del hotel"), "weddings", "landscape"),
  g(img("lacappella/pd-couple.jpg", "Couple on a private terrace facing the Parroquia", "Pareja en una terraza privada frente a la Parroquia"), "privateDinners", "portrait"),
  g(img("hotel/sacred-art.jpg", "Sacred art in the hotel's niches", "Arte sacro en los nichos del hotel"), "hotel", "landscape"),
  g(media.suites[5], "suites", "square"),
  g(img("lacappella/violinists-arches.jpg", "Violin quartet playing at sunset", "Cuarteto de violines tocando al atardecer"), "cappella", "landscape"),
  g(img("weddings/bride-tower.jpg", "Bride on the terrace beside the Parroquia's crown", "Novia en la terraza junto a la corona de la Parroquia"), "weddings", "portrait"),
  g(img("hotel/terrace-lounge.jpg", "Wrought-iron terrace chairs at sunset", "Sillas de hierro forjado en la terraza al atardecer"), "hotel", "landscape"),
  g(img("lacappella/pd-champagne.jpg", "Champagne and chocolate-dipped strawberries", "Champaña y fresas cubiertas de chocolate"), "privateDinners", "square"),
  g(img("lacappella/terrace-dome.jpg", "Terrace tables beside the Parroquia's dome", "Mesas en la terraza junto a la cúpula de la Parroquia"), "cappella", "landscape"),
  g(img("suites/suite-extra-1.jpg", "Suite with oil painting and carved bed", "Suite con óleo y cama tallada"), "suites", "landscape"),
  g(img("weddings/getting-ready.jpg", "Bride getting ready with her bridesmaids", "Novia arreglándose con sus damas"), "weddings", "landscape"),
  g(img("hotel/angel.jpg", "Carved angel in the hotel's chapel", "Ángel tallado en la capilla del hotel"), "hotel", "portrait"),
  g(img("lacappella/sunset-diners.jpg", "Couples dining at sunset over the old town", "Parejas cenando al atardecer sobre el centro histórico"), "cappella", "square"),
  g(img("lacappella/pd-long-table.jpg", "Long table set for a private celebration", "Mesa larga montada para una celebración privada"), "privateDinners", "landscape"),
  g(img("weddings/long-table.jpg", "Wedding banquet among saints and candles", "Banquete de boda entre santos y velas"), "weddings", "landscape"),
  g(img("hotel/ironwork-view.jpg", "The Parroquia framed by wrought iron", "La Parroquia enmarcada por hierro forjado"), "hotel", "square"),
  g(media.suites[6], "suites", "landscape"),
  g(img("lacappella/hostess.jpg", "Welcome at the La Cappella terrace", "Bienvenida en la terraza de La Cappella"), "cappella", "landscape"),
  g(img("weddings/flowers.jpg", "Floral arrangements on the terrace", "Arreglos florales en la terraza"), "weddings", "square"),
  g(img("hotel/niches.jpg", "Illuminated niches with colonial statues", "Nichos iluminados con estatuas coloniales"), "hotel", "landscape"),
  g(img("lacappella/sommelier.jpg", "Wine service at La Cappella", "Servicio de vino en La Cappella"), "cappella", "landscape"),
];
