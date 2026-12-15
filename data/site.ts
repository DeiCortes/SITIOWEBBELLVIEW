/**
 * Business information and integration settings.
 * Everything a non-developer may need to update lives here.
 */
export const site = {
  name: "BellView Historic Boutique Hotel",
  shortName: "BellView",
  restaurant: "La Cappella",
  url: "https://bellviewhotelboutique.com",
  copyrightYear: 2026,

  address: {
    street: "Miramar 363 B",
    neighborhood: "Gringo Gulch, Centro",
    city: "Puerto Vallarta",
    region: "Jal.",
    postalCode: "48300",
    country: "MX",
    /** Single line used in the UI. */
    line: "Miramar 363 B, Centro, Puerto Vallarta, Jal. 48300",
  },

  phone: { display: "+52 322 688 6269", href: "tel:+523226886269" },
  /** WhatsApp number in international format without "+" (used by wa.me links). */
  whatsapp: { display: "322 304 3311", number: "523223043311" },
  email: "vipservice@bellviewhotelboutique.com",

  hours: { restaurant: "17:00–23:00" },

  maps: {
    link: "https://www.google.com/maps/search/?api=1&query=BellView%20Boutique%20Hotel%2C%20Miramar%20363%20B%2C%20Centro%2C%20Puerto%20Vallarta",
    embed:
      "https://maps.google.com/maps?q=Miramar%20363%20B%2C%20Centro%2C%20Puerto%20Vallarta%2C%20Jalisco&z=16&output=embed",
  },

  /**
   * OpenTable: set `rid` to La Cappella's restaurant ID to deep-link straight into the
   * booking widget. While empty, "Find a table" opens an OpenTable search instead.
   */
  openTable: { rid: "984736" },

  /**
   * Hotel booking engine (Direct-Book, as on the current site). Placeholders: {checkIn}, {checkOut},
   * {adults}, {lang}. If emptied, "Check availability" opens a pre-filled WhatsApp message instead.
   */
  bookingEngine: {
    urlTemplate:
      "https://direct-book.com/properties/bellviewhistorichotelboutiquedirect?locale={lang}&items[0][adults]={adults}&items[0][children]=0&items[0][infants]=0&currency=MXN&checkInDate={checkIn}&checkOutDate={checkOut}&trackPage=yes",
  },

  social: {
    instagram: "https://www.instagram.com/bellviewhotelboutique",
    facebook: "https://www.facebook.com/BellviewHotelBoutique",
    tiktok: "https://www.tiktok.com/@bellviewhotelboutique",
  },

  /** Crest taken from the Wix site at 1920 px and trimmed (the original 102×80 PNG stays in /logos as a backup). */
  logo: { src: "/logos/bellview-logo-hd.png", width: 522, height: 400 },

  dining: {
    /** OpenTable slots: 5:00 PM – 9:30 PM (the restaurant is open until 11 PM). */
    times: ["17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30"],
    partySizes: [2, 3, 4, 5, 6],
  },

  /**
   * Wine portal (online cellar / wine shop). Paste its URL here and the "Explore our wine portal"
   * button on /la-cappella links to it. While empty, the button opens the wine list PDF.
   */
  winePortal: { url: "" },
  stay: { adults: [1, 2, 3, 4] },

  giftAmounts: [50, 100, 150, 200, 300, 500, 1000],
} as const;
