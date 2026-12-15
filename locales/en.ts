/**
 * English dictionary (default locale).
 *
 * Conventions:
 * - `*word*` inside titles renders as an italic serif emphasis (see components/ui/Emphasis.tsx).
 * - `{name}` placeholders are filled with `fmt()` from lib/i18n.ts.
 * - Text in [square brackets] is placeholder content waiting for real data
 *   (guest names, real reviews, suite names...). Replace before launch.
 * - `es.ts` must keep exactly the same shape: TypeScript enforces it via `Dictionary`.
 */
export const en = {
  meta: {
    title: "BellView Historic Boutique Hotel & La Cappella · Puerto Vallarta",
    description:
      "Seven antique-filled suites and candlelit Italian dining at La Cappella, overlooking the Church of Our Lady of Guadalupe in Puerto Vallarta's historic Gringo Gulch.",
  },

  topBar: {
    hours: "La Cappella · Open daily 5–11 PM",
    hoursShort: "5–11 PM",
    call: "Call",
    whatsapp: "WhatsApp",
  },

  nav: {
    links: {
      laCappella: "La Cappella",
      suites: "Suites",
      privateDinners: "Private dinners",
      weddings: "Weddings",
      gallery: "Gallery",
      gifts: "Gifts",
      concierge: "Concierge",
    },
    enquire: "Enquire",
    reserve: "Reserve",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
    home: "BellView, back to top",
    tagline: "Historic Boutique Hotel",
    skip: "Skip to content",
  },

  hero: {
    badge: "MICHELIN Guide Key · 2024 · 2025 · 2026",
    eyebrow: "Historic boutique hotel · Gringo Gulch, Puerto Vallarta",
    title: "Serenity and *beauty* come together.",
    subtitle:
      "Seven antique suites with king beds, sacred art and views over the Church of Our Lady of Guadalupe, the Sierra Madre and the Pacific. Upstairs, La Cappella serves Italian dinners by candlelight.",
    scroll: "Discover",
  },

  booking: {
    label: "Reservations",
    tabs: { dine: "Dine at La Cappella", stay: "Stay at BellView" },
    date: "Date",
    time: "Time",
    party: "Guests",
    partyOption: "{n} guests",
    findTable: "Find a table",
    dineNote: "Parties of 7 or more, please contact our concierge.",
    checkIn: "Check-in",
    checkOut: "Check-out",
    adults: "Guests",
    adultOne: "{n} adult",
    adultOther: "{n} adults",
    checkAvailability: "Check availability",
    stayNote: "Best rate guaranteed when you book direct.",
    stayMessage:
      "Hello BellView, I would like to check availability for a suite.\nCheck-in: {checkIn}\nCheck-out: {checkOut}\nGuests: {adults}",
    errors: {
      date: "Please choose a date.",
      dates: "Please choose your check-in and check-out dates.",
      order: "Check-out must be after check-in.",
    },
  },

  authority: {
    label: "Recognised by",
    items: ["MICHELIN Guide", "Tripadvisor Travellers' Choice", "OpenTable Diners' Choice 2025"],
  },

  cappella: {
    eyebrow: "La Cappella · Fine Italian dining",
    title: "Dinner by candlelight, *above the bells.*",
    lead:
      "La Cappella is a terrace restaurant above the rooftops of the old town. We serve Italian cooking with Mexican produce, a live violin plays every night and the Parroquia's crown lights up as the sun goes down.",
    highlights: [
      { value: "5 – 11 PM", label: "Open daily" },
      { value: "Live violin", label: "Every evening" },
      { value: "Adults only", label: "Smart casual" },
    ],
    menusLabel: "Explore the menus",
    menus: {
      dinner: "Dinner menu",
      wine: "Wine selection",
      cocktails: "Cocktails",
      desserts: "Desserts",
      special: "Special menu",
    },
    menuModal: {
      close: "Close menu",
      pdf: "View full menu (PDF)",
      external: "Open full menu",
      sample:
        "A few dishes from the current menu. The full menu is in the PDF and on the La Cappella page.",
      reserve: "Reserve a table",
    },
    policiesTitle: "Before you dine",
    policies: [
      {
        title: "Reservations",
        text: "We hold your table for 15 minutes after your reservation time.",
      },
      {
        title: "Sunset tables",
        text: "Terrace tables facing the sunset are assigned in order of arrival.",
      },
      { title: "Dress code", text: "Smart casual: elegant, relaxed and comfortable." },
      {
        title: "Adults only",
        text: "La Cappella is an adults-only dining room. Each reservation has a stay of 2 hours 30 minutes.",
      },
    ],
    testimonial: {
      quote:
        "Super romantic with views of a giant Cathedral and live music at the restaurant. The ceiling of parts of the restaurant even reminded me of the Sistine Chapel.",
      author: "Sam E.",
      source: "Guest review",
    },
    explore: "Explore La Cappella",
  },

  /** Dedicated restaurant page: /[lang]/la-cappella */
  cappellaPage: {
    meta: {
      title: "La Cappella Restaurant · Fine Italian Dining in Puerto Vallarta | BellView",
      description:
        "Italian and international cuisine by Chef Erick Oliva, live violin every night and unobstructed sunset views of the Church of Our Lady of Guadalupe. Adults only, open daily 5–11 PM.",
    },
    hero: {
      eyebrow: "La Cappella · Fine Italian & international cuisine",
      title: "Sunset, violins and *Italian cuisine* above the bells.",
      lead:
        "An open-air dining room high above Gringo Gulch, facing the crown of the Church of Our Lady of Guadalupe and the Bay of Banderas. One of the most romantic restaurants in Puerto Vallarta.",
      facts: ["Open daily · 5–11 PM", "Live violin every night", "Adults only"],
      awardsLabel: "Recognised by",
      awards: {
        michelin: "MICHELIN Guide",
        opentable: "OpenTable Diners' Choice 2025",
        tripadvisor: "Tripadvisor Travellers' Choice 2024",
      },
    },
    reserve: {
      title: "Reserve your table",
      note: "Online reservations from 5:00 to 9:30 PM through OpenTable. Parties of 7 or more, please contact our concierge.",
      cta: "Reserve a table",
    },
    experience: {
      eyebrow: "The experience",
      title: "Old-world charm, *a modern Italian kitchen.*",
      paragraphs: [
        "La Cappella offers Italian and international cuisine in a sophisticated, open-air setting. Chef Erick Oliva's kitchen pairs Italian technique with the best of Mexican produce: handmade pasta, seafood from the bay, prime cuts and a pastry kitchen with its own sugar-free creations.",
        "Every evening a live violin accompanies dinner while the sun sets over the Pacific and the crown of the Guadalupe church lights up, close enough to almost touch. To keep the atmosphere intimate and quiet for couples and anniversaries, La Cappella is an adults-only restaurant.",
      ],
      chefName: "Chef Erick Oliva",
      chefRole: "Executive Chef, La Cappella",
      pillars: [
        { title: "Italian & international", text: "Antipasti, handmade pastas, seafood and the chef's specialities." },
        { title: "Live violin", text: "Music at the table every night of the week." },
        { title: "Adults only", text: "An intimate, quiet room designed for couples." },
        { title: "Unobstructed views", text: "The Guadalupe crown, the old town and the Bay of Banderas." },
      ],
    },
    menus: {
      eyebrow: "The menus",
      title: "Five menus, *one unforgettable evening.*",
      tablistLabel: "La Cappella menus",
      prices: "Prices in Mexican pesos (MXN). Menus change with the seasons: the PDF always has the current version.",
      pdf: "View full menu (PDF)",
      winePortal: "Explore our wine portal",
      reserve: "Reserve a table",
    },
    privateDinner: {
      eyebrow: "Private dinners & intimate celebrations",
      title: "Proposals, anniversaries, *just the two of you.*",
      lead:
        "A private terrace facing the Parroquia, a five-course tasting menu by Chef Erick Oliva and personal service for four hours. We prepare candles, roses, music and every detail you imagine.",
      bullets: [
        "Five-course tasting menu",
        "Private terrace for four hours",
        "Marriage proposals and anniversaries",
        "Candles, roses and live music on request",
      ],
      cta: "Plan it on WhatsApp",
      contact: "Concierge WhatsApp · 322 304 3311",
      message: "Hello BellView Concierge, I would like to plan a private dinner at La Cappella.",
    },
    policies: {
      eyebrow: "Important information",
      title: "Before you *dine.*",
      items: [
        { title: "Hours", text: "Open daily from 5:00 to 11:00 PM. Online reservations from 5:00 to 9:30 PM." },
        { title: "Reservations", text: "All tables require a prior reservation, especially at sunset (5–7 PM) and in high season." },
        { title: "Dress code", text: "Smart casual. Please, no swimwear, beach sandals or tank tops." },
        { title: "Grace period", text: "We hold reservations for 15 minutes. Arrive on time so you don't miss the sunset." },
        { title: "Sunset tables", text: "Tables are assigned in order of arrival; we cannot guarantee a specific table in advance." },
        { title: "Time limit", text: "Each reservation has a stay of 2 hours and 30 minutes." },
        { title: "Adults only", text: "To keep the room intimate and quiet, we cannot accommodate children or infants." },
        { title: "Pets", text: "Pets are not permitted in the dining area. Certified service animals are welcome with prior notice." },
        { title: "Noise", text: "Excessive noise that affects other diners' experience is not permitted." },
      ],
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        {
          q: "What is the dress code at La Cappella?",
          a: "Smart casual. We kindly ask guests to avoid swimwear, beach sandals, sportswear or tank tops. Many couples dress up for anniversaries and special date nights.",
        },
        {
          q: "Is there a good view of the sunset?",
          a: "Yes. Our open-air dining room faces the Pacific sunset with unobstructed views of the Church of Our Lady of Guadalupe and downtown Puerto Vallarta.",
        },
        {
          q: "Is La Cappella suitable for a romantic occasion or anniversary?",
          a: "Absolutely. It is an adults-only restaurant with live violin music every evening, and our concierge can arrange a private dinner on its own terrace.",
        },
        {
          q: "How do I get to the restaurant?",
          a: "We are in the historic centre (Gringo Gulch). The streets around us are steep and cobblestoned, so we recommend taking a taxi or Uber directly to the entrance of BellView Boutique Hotel.",
        },
        {
          q: "Do I need a reservation?",
          a: "Yes, reservations are required and highly recommended for the sunset hour (5–7 PM) and high season. You can book on this page through OpenTable.",
        },
      ],
    },
    gallery: {
      eyebrow: "Gallery",
      title: "From the kitchen, the bar *and the terrace.*",
    },
    reviews: {
      eyebrow: "Guest reviews",
      title: "What our *guests say.*",
      headline: "This restaurant was so amazing.",
      quote:
        "Great treat for a date night or special occasion. I went on a Saturday night and had a lovely dinner. Super romantic with views of a giant Cathedral and live music at the restaurant. The ceiling of parts of the restaurant even reminded me of the Sistine Chapel.",
      author: "Sam E.",
      source: "Guest review",
    },
    location: {
      eyebrow: "Find us",
      title: "Miramar 363 B, *Gringo Gulch.*",
      lead: "In the historic centre of Puerto Vallarta, inside BellView Historic Boutique Hotel. The streets are steep and cobblestoned: we recommend arriving by taxi or Uber.",
      directions: "Get directions",
      call: "Call",
      whatsapp: "WhatsApp",
      email: "Email",
      mapTitle: "Map: La Cappella at BellView Hotel, Miramar 363 B, Puerto Vallarta",
    },
    backHome: "Back to BellView Hotel",
  },

  privateDinner: {
    eyebrow: "Private dinners",
    title: "A terrace, a table, *just the two of you.*",
    lead:
      "Chef Erick Oliva creates a romantic five-course menu with wine pairing for two. It is served on your own private terrace, and the evening is yours for four hours.",
    features: [
      "Five courses with wine pairing",
      "Private terrace for four hours",
      "Candles, roses and personal service",
      "A menu designed by Chef Erick Oliva",
    ],
    chef: "Chef Erick Oliva",
    chefRole: "Executive chef, La Cappella",
    cta: "Plan a private dinner",
  },

  welcome: {
    eyebrow: "Welcome to BellView",
    title: "A historic home *between the mountains and the sea.*",
    paragraphs: [
      "BellView sits high in Gringo Gulch, the cobbled hillside of old Puerto Vallarta, with the Sierra Madre behind it and the Pacific in front. The house is filled with sacred art, antiques and handmade tiles, and it has kept the calm of a private residence.",
      "From the terraces you can see over the red-tiled roofs to the crown of the Parroquia de Nuestra Señora de Guadalupe, close enough to hear the bells and to watch the bay turn gold at dusk.",
    ],
    stats: [
      { value: "7", label: "Suites with king beds" },
      { value: "140", label: "Guests for weddings" },
      { value: "5–11", label: "La Cappella, every night" },
    ],
  },

  suites: {
    eyebrow: "The Suites",
    title: "Seven suites, *seven stories.*",
    lead:
      "Each suite is furnished differently, with antiques and art, and each has a king bed and a view over the city, the bay or the Parroquia.",
    prev: "Previous suite",
    next: "Next suite",
    king: "King bed",
    enquire: "Enquire about this suite",
    enquireNote: "Suite: {name}",
    views: { parroquia: "Parroquia view", bay: "Bay view", city: "City view" },
    items: {
      "suite-1": {
        name: "[Suite One]",
        text: "Carved wood, sacred art and a private balcony facing the Parroquia's crown.",
      },
      "suite-2": {
        name: "[Suite Two]",
        text: "Morning light over the bay and a soft palette of linen and old gold.",
      },
      "suite-3": {
        name: "[Suite Three]",
        text: "Handmade tiles, a wrought-iron bed and the rooftops of the old town at your window.",
      },
      "suite-4": {
        name: "[Suite Four]",
        text: "Our most romantic suite, with a terrace facing the sunset over the Pacific.",
      },
      "suite-5": {
        name: "[Suite Five]",
        text: "Antique mirrors, colonial arches and quiet views of the Sierra Madre.",
      },
      "suite-6": {
        name: "[Suite Six]",
        text: "A calm, light-filled suite looking out to the bells of Guadalupe.",
      },
      "suite-7": {
        name: "[Suite Seven]",
        text: "Spacious and secluded, with city lights below and the bay beyond.",
      },
    },
  },

  amenities: {
    eyebrow: "During your stay",
    title: "Everything close, *nothing rushed.*",
    items: {
      restaurant: {
        title: "Restaurant",
        text: "Dinner at La Cappella every evening, with live violin on the terrace.",
      },
      roomService: {
        title: "Room service",
        text: "Breakfast and evening dishes brought to your suite.",
      },
      pool: {
        title: "Pool",
        text: "A quiet pool facing the cathedral, for swims in the afternoon heat.",
      },
      concierge: {
        title: "Concierge",
        text: "Restaurants, boats, transfers and tours, arranged by people who know Vallarta.",
      },
    },
  },

  weddings: {
    eyebrow: "Weddings at BellView",
    title: "Say *I do* above Puerto Vallarta.",
    lead:
      "An intimate wedding on the terraces, with the bay below and the Parroquia's bells overhead. Our team handles the details from the first toast to the last dance.",
    stats: [
      { value: "140", label: "Guests maximum" },
      { value: "4 h", label: "Open bar included" },
      { value: "3", label: "Chef's menus" },
    ],
    features: [
      {
        n: "01",
        title: "The venue",
        text: "Terraces overlooking the bay, the old town and the cathedral.",
      },
      {
        n: "02",
        title: "All inclusive",
        text: "Dinner, open bar, setup and coordination in a single proposal.",
      },
      {
        n: "03",
        title: "Getting ready",
        text: "Our suites are where the couple and their family prepare for the day.",
      },
      {
        n: "04",
        title: "Live music",
        text: "A violin trio plays for your ceremony and cocktail hour.",
      },
    ],
    testimonial: {
      quote:
        "[Placeholder review: replace with a real couple's quote.] Every detail was handled, and all we had to do was enjoy the sunset with the people we love.",
      author: "[Couple names]",
      source: "Married at BellView",
    },
    cta: "Request a wedding proposal",
  },

  gallery: {
    eyebrow: "Gallery",
    title: "Moments at *BellView.*",
    filters: {
      all: "All",
      hotel: "Hotel",
      suites: "Suites",
      cappella: "La Cappella",
      weddings: "Weddings",
      privateDinners: "Private dinners",
    },
    open: "Open image: {alt}",
    close: "Close",
    prev: "Previous image",
    next: "Next image",
    counter: "{current} of {total}",
  },

  gifts: {
    eyebrow: "Gift certificates",
    title: "Give an evening *at BellView.*",
    lead: "Give someone dinner at La Cappella or a night in one of our suites.",
    amountLabel: "Choose an amount (USD)",
    cardLabel: "Gift certificate",
    cta: "Request a {amount} certificate",
    validity: "Valid for 3 months from the date of purchase.",
    paymentsTitle: "Payment methods",
    payments: ["Credit or debit card", "Bank transfer", "Deposit in Mexico", "Bitcoin"],
    conciergeNote: "Gift certificate: {amount} USD",
  },

  goodToKnow: {
    eyebrow: "Good to know",
    title: "Before you *arrive.*",
    items: [
      {
        title: "A historic building",
        text: "BellView is a historic house with stairs throughout and no elevator. If climbing stairs is difficult for you, please write to us before booking and we will recommend the most suitable suite.",
      },
      {
        title: "The bells of Guadalupe",
        text: "Our neighbour is the Parroquia de Nuestra Señora de Guadalupe, and its bells ring through the day. Most guests enjoy them, but if you are a light sleeper please let us know.",
      },
    ],
  },

  concierge: {
    eyebrow: "Concierge",
    title: "Tell us *what you have in mind.*",
    lead: "Send us your request and our concierge will reply on WhatsApp, usually within a few hours.",
    categoryLabel: "I would like to enquire about",
    categories: {
      dinner: "Dinner",
      privateDinner: "Private dinner",
      stay: "Stay",
      wedding: "Wedding",
      gift: "Gift",
    },
    name: "Full name",
    phone: "WhatsApp / Phone",
    email: "Email",
    date: "Preferred date",
    guests: "Number of guests",
    notes: "Notes",
    notesPlaceholder: "Celebrations, dietary needs, the view you dream of...",
    submit: "Send via WhatsApp",
    submitEmail: "Send by email",
    emailFallback: "Prefer email?",
    emailLink: "Send by email",
    weddingHint: "For weddings we recommend email: our events team will reply with a detailed proposal.",
    sending: "Sending...",
    sent: "Thank you, {name}. Your request is with our concierge and we will reply to {email} shortly.",
    sendFailed: "We could not send your message right now. Please try again, use WhatsApp, or",
    openMailApp: "open your email app",
    error: "Please add your name and a phone number or email.",
    emailError: "Please add your name and a valid email so we can reply.",
    privacy: "We only use your details to reply to your request.",
    direct: "Or reach us directly",
    message: {
      greeting: "Hello BellView Concierge,",
      request: "Request",
      name: "Name",
      phone: "Phone",
      email: "Email",
      date: "Date",
      guests: "Guests",
      notes: "Notes",
      subject: "Concierge request: {category}",
    },
  },

  findUs: {
    eyebrow: "Find us",
    title: "In the heart of *old Vallarta.*",
    lead: "Steps from the Malecón and the Parroquia, up the cobbled lanes of Gringo Gulch.",
    address: "Address",
    directions: "Open in Google Maps",
    phone: "Phone",
    whatsapp: "WhatsApp",
    email: "Email",
    hours: "La Cappella",
    hoursValue: "Daily, 5–11 PM",
    mapTitle: "Map showing BellView Historic Boutique Hotel in Puerto Vallarta",
    ctaTitle: "Watch the sun set *from BellView.*",
    ctaText: "Reserve a sunset table at La Cappella or stay with us in the old town.",
    ctaReserve: "Reserve a table",
    ctaStay: "Book your suite",
  },

  footer: {
    tagline: "Historic boutique hotel & La Cappella, in Gringo Gulch, Puerto Vallarta.",
    columns: { stay: "Stay", cappella: "La Cappella", contact: "Contact" },
    stayLinks: {
      suites: "The Suites",
      amenities: "During your stay",
      weddings: "Weddings",
      goodToKnow: "Good to know",
    },
    cappellaLinks: {
      reserve: "Reserve a table",
      privateDinners: "Private dinners",
      gifts: "Gift certificates",
      gallery: "Gallery",
    },
    rights: "All rights reserved.",
    backToTop: "Back to top",
  },
};

export type Dictionary = typeof en;
