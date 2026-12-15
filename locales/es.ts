import type { Dictionary } from "./en";

/**
 * Diccionario en español. Debe tener exactamente la misma forma que `en.ts`
 * (TypeScript lo exige mediante el tipo `Dictionary`).
 * Convenciones: `*palabra*` = cursiva serif enfática · `{variable}` = interpolación con `fmt()`
 * · [corchetes] = contenido provisional por reemplazar.
 */
export const es: Dictionary = {
  meta: {
    title: "BellView Historic Boutique Hotel & La Cappella · Puerto Vallarta",
    description:
      "Siete suites con antigüedades y cocina italiana a la luz de las velas en La Cappella, frente a la Parroquia de Nuestra Señora de Guadalupe, en el histórico Gringo Gulch de Puerto Vallarta.",
  },

  topBar: {
    hours: "La Cappella · Abierto diario 5–11 PM",
    hoursShort: "5–11 PM",
    call: "Llamar",
    whatsapp: "WhatsApp",
  },

  nav: {
    links: {
      laCappella: "La Cappella",
      suites: "Suites",
      privateDinners: "Cenas privadas",
      weddings: "Bodas",
      gallery: "Galería",
      gifts: "Regalos",
      concierge: "Concierge",
    },
    enquire: "Consultar",
    reserve: "Reservar",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    language: "Idioma",
    home: "BellView, volver al inicio",
    tagline: "Hotel Boutique Histórico",
    skip: "Saltar al contenido",
  },

  hero: {
    badge: "Llave de la Guía MICHELIN · 2024 · 2025 · 2026",
    eyebrow: "Hotel boutique histórico · Gringo Gulch, Puerto Vallarta",
    title: "La serenidad y la *belleza* se encuentran.",
    subtitle:
      "Siete suites antiguas con cama King, arte sacro y vistas a la Parroquia de Nuestra Señora de Guadalupe, la Sierra Madre y el Pacífico. En lo alto, La Cappella sirve cenas italianas a la luz de las velas.",
    scroll: "Descubrir",
  },

  booking: {
    label: "Reservaciones",
    tabs: { dine: "Cenar en La Cappella", stay: "Hospedarse en BellView" },
    date: "Fecha",
    time: "Hora",
    party: "Personas",
    partyOption: "{n} personas",
    findTable: "Buscar mesa",
    dineNote: "Para grupos de 7 o más, contacte a nuestro concierge.",
    checkIn: "Llegada",
    checkOut: "Salida",
    adults: "Huéspedes",
    adultOne: "{n} adulto",
    adultOther: "{n} adultos",
    checkAvailability: "Ver disponibilidad",
    stayNote: "Mejor tarifa garantizada reservando directo.",
    stayMessage:
      "Hola BellView, me gustaría consultar disponibilidad para una suite.\nLlegada: {checkIn}\nSalida: {checkOut}\nHuéspedes: {adults}",
    errors: {
      date: "Por favor elija una fecha.",
      dates: "Por favor elija sus fechas de llegada y salida.",
      order: "La salida debe ser posterior a la llegada.",
    },
  },

  authority: {
    label: "Reconocidos por",
    items: ["Guía MICHELIN", "Tripadvisor Travellers' Choice", "OpenTable Diners' Choice 2025"],
  },

  cappella: {
    eyebrow: "La Cappella · Alta cocina italiana",
    title: "Cenas a la luz de las velas, *sobre las campanas.*",
    lead:
      "La Cappella es un restaurante en terraza sobre los tejados del centro histórico. Servimos cocina italiana con producto mexicano, un violín toca en vivo cada noche y la corona de la Parroquia se ilumina al caer el sol.",
    highlights: [
      { value: "5 – 11 PM", label: "Abierto diario" },
      { value: "Violín en vivo", label: "Todas las noches" },
      { value: "Solo adultos", label: "Smart casual" },
    ],
    menusLabel: "Conozca los menús",
    menus: {
      dinner: "Menú de cena",
      wine: "Selección de vinos",
      cocktails: "Coctelería",
      desserts: "Postres",
      special: "Menú especial",
    },
    menuModal: {
      close: "Cerrar menú",
      pdf: "Ver menú completo (PDF)",
      external: "Abrir menú completo",
      sample:
        "Algunos platillos del menú vigente. El menú completo está en el PDF y en la página de La Cappella.",
      reserve: "Reservar mesa",
    },
    policiesTitle: "Antes de su cena",
    policies: [
      {
        title: "Reservaciones",
        text: "Guardamos su mesa durante 15 minutos después de la hora reservada.",
      },
      {
        title: "Mesas al atardecer",
        text: "Las mesas de terraza frente al atardecer se asignan por orden de llegada.",
      },
      { title: "Código de vestimenta", text: "Smart casual: elegante, relajado y cómodo." },
      {
        title: "Solo adultos",
        text: "La Cappella es un comedor exclusivo para adultos. Cada reservación tiene una estancia de 2 horas 30 minutos.",
      },
    ],
    testimonial: {
      quote:
        "Súper romántico, con vista a una catedral gigante y música en vivo en el restaurante. El techo de algunas partes del restaurante incluso me recordó a la Capilla Sixtina.",
      author: "Sam E.",
      source: "Reseña de huésped (traducida)",
    },
    explore: "Conozca La Cappella",
  },

  cappellaPage: {
    meta: {
      title: "Restaurante La Cappella · Alta cocina italiana en Puerto Vallarta | BellView",
      description:
        "Cocina italiana e internacional del Chef Erick Oliva, violín en vivo todas las noches y vista sin obstáculos al atardecer y a la Parroquia de Nuestra Señora de Guadalupe. Solo adultos, abierto diario de 5 a 11 PM.",
    },
    hero: {
      eyebrow: "La Cappella · Alta cocina italiana e internacional",
      title: "Atardecer, violines y *cocina italiana* sobre las campanas.",
      lead:
        "Un comedor al aire libre en lo alto de Gringo Gulch, frente a la corona de la Parroquia de Nuestra Señora de Guadalupe y la Bahía de Banderas. Uno de los restaurantes más románticos de Puerto Vallarta.",
      facts: ["Abierto diario · 5–11 PM", "Violín en vivo cada noche", "Solo adultos"],
      awardsLabel: "Reconocido por",
      awards: {
        michelin: "Guía MICHELIN",
        opentable: "OpenTable Diners' Choice 2025",
        tripadvisor: "Tripadvisor Travellers' Choice 2024",
      },
    },
    reserve: {
      title: "Reserve su mesa",
      note: "Reservaciones en línea de 5:00 a 9:30 PM a través de OpenTable. Para grupos de 7 o más, contacte a nuestro concierge.",
      cta: "Reservar mesa",
    },
    experience: {
      eyebrow: "La experiencia",
      title: "Encanto del viejo mundo, *cocina italiana moderna.*",
      paragraphs: [
        "La Cappella ofrece cocina italiana e internacional en un ambiente sofisticado al aire libre. La cocina del Chef Erick Oliva une la técnica italiana con lo mejor del producto mexicano: pasta artesanal, mariscos de la bahía, cortes selectos y una pastelería con creaciones propias sin azúcar.",
        "Cada noche un violín en vivo acompaña la cena mientras el sol se pone sobre el Pacífico y se ilumina la corona de la Parroquia de Guadalupe, tan cerca que casi se puede tocar. Para mantener un ambiente íntimo y tranquilo para parejas y aniversarios, La Cappella es un restaurante solo para adultos.",
      ],
      chefName: "Chef Erick Oliva",
      chefRole: "Chef ejecutivo, La Cappella",
      pillars: [
        { title: "Italiana e internacional", text: "Antipasti, pastas artesanales, mariscos y las especialidades del chef." },
        { title: "Violín en vivo", text: "Música en la mesa todas las noches de la semana." },
        { title: "Solo adultos", text: "Un comedor íntimo y tranquilo pensado para parejas." },
        { title: "Vista sin obstáculos", text: "La corona de Guadalupe, el centro histórico y la Bahía de Banderas." },
      ],
    },
    menus: {
      eyebrow: "Los menús",
      title: "Cinco cartas, *una noche inolvidable.*",
      tablistLabel: "Menús de La Cappella",
      prices: "Precios en pesos mexicanos (MXN). Los menús cambian con las temporadas: el PDF siempre tiene la versión vigente.",
      pdf: "Ver menú completo (PDF)",
      winePortal: "Explorar nuestro portal de vinos",
      reserve: "Reservar mesa",
    },
    privateDinner: {
      eyebrow: "Cenas privadas y celebraciones íntimas",
      title: "Propuestas, aniversarios, *solo ustedes dos.*",
      lead:
        "Una terraza privada frente a la Parroquia, un menú degustación de cinco tiempos del Chef Erick Oliva y servicio personal durante cuatro horas. Preparamos velas, rosas, música y cada detalle que imagine.",
      bullets: [
        "Menú degustación de cinco tiempos",
        "Terraza privada por cuatro horas",
        "Propuestas de matrimonio y aniversarios",
        "Velas, rosas y música en vivo a solicitud",
      ],
      cta: "Planéela por WhatsApp",
      contact: "WhatsApp del Concierge · 322 304 3311",
      message: "Hola Concierge de BellView, me gustaría planear una cena privada en La Cappella.",
    },
    policies: {
      eyebrow: "Información importante",
      title: "Antes de su *cena.*",
      items: [
        { title: "Horario", text: "Abierto diario de 5:00 a 11:00 PM. Reservaciones en línea de 5:00 a 9:30 PM." },
        { title: "Reservaciones", text: "Todas las mesas requieren reservación previa, sobre todo al atardecer (5–7 PM) y en temporada alta." },
        { title: "Código de vestimenta", text: "Smart casual. Por favor, sin trajes de baño, sandalias de playa ni camisetas sin mangas." },
        { title: "Tolerancia", text: "Guardamos las reservaciones 15 minutos. Llegue a tiempo para no perderse el atardecer." },
        { title: "Mesas al atardecer", text: "Las mesas se asignan por orden de llegada; no podemos garantizar una mesa específica con anticipación." },
        { title: "Tiempo de estancia", text: "Cada reservación tiene una estancia de 2 horas y 30 minutos." },
        { title: "Solo adultos", text: "Para mantener un ambiente íntimo y tranquilo, no podemos recibir niños ni bebés." },
        { title: "Mascotas", text: "No se permiten mascotas en el comedor. Los animales de servicio certificados son bienvenidos con previo aviso." },
        { title: "Ruido", text: "No se permite ruido excesivo que afecte la experiencia de los demás comensales." },
      ],
    },
    faq: {
      title: "Preguntas frecuentes",
      items: [
        {
          q: "¿Cuál es el código de vestimenta en La Cappella?",
          a: "Smart casual. Pedimos amablemente evitar trajes de baño, sandalias de playa, ropa deportiva o camisetas sin mangas. Muchas parejas se arreglan para aniversarios y citas especiales.",
        },
        {
          q: "¿Hay buena vista del atardecer?",
          a: "Sí. Nuestro comedor al aire libre mira al atardecer del Pacífico, con vista sin obstáculos a la Parroquia de Nuestra Señora de Guadalupe y al centro de Puerto Vallarta.",
        },
        {
          q: "¿La Cappella es adecuada para una ocasión romántica o un aniversario?",
          a: "Por supuesto. Es un restaurante solo para adultos con violín en vivo todas las noches, y nuestro concierge puede organizar una cena privada en su propia terraza.",
        },
        {
          q: "¿Cómo llego al restaurante?",
          a: "Estamos en el centro histórico (Gringo Gulch). Las calles a nuestro alrededor son empinadas y empedradas, así que recomendamos llegar en taxi o Uber directo a la entrada de BellView Boutique Hotel.",
        },
        {
          q: "¿Necesito reservación?",
          a: "Sí, la reservación es necesaria y muy recomendable para la hora del atardecer (5–7 PM) y la temporada alta. Puede reservar en esta página a través de OpenTable.",
        },
      ],
    },
    gallery: {
      eyebrow: "Galería",
      title: "De la cocina, el bar *y la terraza.*",
    },
    reviews: {
      eyebrow: "Reseñas de huéspedes",
      title: "Lo que dicen *nuestros comensales.*",
      headline: "Este restaurante fue increíble.",
      quote:
        "Un gran detalle para una cita o una ocasión especial. Fui un sábado por la noche y tuve una cena encantadora. Súper romántico, con vista a una catedral gigante y música en vivo en el restaurante. El techo de algunas partes del restaurante incluso me recordó a la Capilla Sixtina.",
      author: "Sam E.",
      source: "Reseña de huésped (traducida)",
    },
    location: {
      eyebrow: "Cómo llegar",
      title: "Miramar 363 B, *Gringo Gulch.*",
      lead: "En el centro histórico de Puerto Vallarta, dentro de BellView Historic Boutique Hotel. Las calles son empinadas y empedradas: recomendamos llegar en taxi o Uber.",
      directions: "Cómo llegar",
      call: "Llamar",
      whatsapp: "WhatsApp",
      email: "Correo",
      mapTitle: "Mapa: La Cappella en BellView Hotel, Miramar 363 B, Puerto Vallarta",
    },
    backHome: "Volver a BellView Hotel",
  },

  privateDinner: {
    eyebrow: "Cenas privadas",
    title: "Una terraza, una mesa, *solo para ustedes dos.*",
    lead:
      "El Chef Erick Oliva crea un menú romántico de cinco tiempos con maridaje para dos. Se sirve en su propia terraza privada y la velada es suya durante cuatro horas.",
    features: [
      "Cinco tiempos con maridaje",
      "Terraza privada por cuatro horas",
      "Velas, rosas y servicio personalizado",
      "Menú diseñado por el Chef Erick Oliva",
    ],
    chef: "Chef Erick Oliva",
    chefRole: "Chef ejecutivo, La Cappella",
    cta: "Planear una cena privada",
  },

  welcome: {
    eyebrow: "Bienvenidos a BellView",
    title: "Una casa histórica *entre la sierra y el mar.*",
    paragraphs: [
      "BellView está en lo alto de Gringo Gulch, la ladera empedrada del viejo Puerto Vallarta, con la Sierra Madre a la espalda y el Pacífico enfrente. La casa está llena de arte sacro, antigüedades y azulejos hechos a mano, y conserva la calma de una residencia privada.",
      "Desde las terrazas se ve, sobre los tejados rojos, la corona de la Parroquia de Nuestra Señora de Guadalupe, tan cerca que se escuchan las campanas y se ve la bahía volverse dorada al atardecer.",
    ],
    stats: [
      { value: "7", label: "Suites con cama King" },
      { value: "140", label: "Invitados para bodas" },
      { value: "5–11", label: "La Cappella, cada noche" },
    ],
  },

  suites: {
    eyebrow: "Las Suites",
    title: "Siete suites, *siete historias.*",
    lead:
      "Cada suite está amueblada de forma distinta, con antigüedades y arte, y todas tienen cama King y vista a la ciudad, la bahía o la Parroquia.",
    prev: "Suite anterior",
    next: "Suite siguiente",
    king: "Cama King",
    enquire: "Consultar por esta suite",
    enquireNote: "Suite: {name}",
    views: { parroquia: "Vista a la Parroquia", bay: "Vista a la bahía", city: "Vista a la ciudad" },
    items: {
      "suite-1": {
        name: "[Suite Uno]",
        text: "Madera tallada, arte sacro y un balcón privado frente a la corona de la Parroquia.",
      },
      "suite-2": {
        name: "[Suite Dos]",
        text: "Luz de la mañana sobre la bahía y una paleta suave de lino y oro viejo.",
      },
      "suite-3": {
        name: "[Suite Tres]",
        text: "Azulejos artesanales, cama de hierro forjado y los tejados del centro en su ventana.",
      },
      "suite-4": {
        name: "[Suite Cuatro]",
        text: "Nuestra suite más romántica, con una terraza frente al atardecer sobre el Pacífico.",
      },
      "suite-5": {
        name: "[Suite Cinco]",
        text: "Espejos antiguos, arcos coloniales y vistas tranquilas a la Sierra Madre.",
      },
      "suite-6": {
        name: "[Suite Seis]",
        text: "Una suite serena y luminosa, con vista a las campanas de Guadalupe.",
      },
      "suite-7": {
        name: "[Suite Siete]",
        text: "Amplia y apartada, con las luces de la ciudad abajo y la bahía al fondo.",
      },
    },
  },

  amenities: {
    eyebrow: "Durante su estancia",
    title: "Todo cerca, *nada con prisa.*",
    items: {
      restaurant: {
        title: "Restaurante",
        text: "Cena en La Cappella cada noche, con violín en vivo en la terraza.",
      },
      roomService: {
        title: "Room service",
        text: "Desayunos y platillos de la noche servidos en su suite.",
      },
      pool: {
        title: "Alberca",
        text: "Una alberca tranquila frente a la catedral, para nadar en el calor de la tarde.",
      },
      concierge: {
        title: "Concierge",
        text: "Restaurantes, paseos en barco, traslados y tours, organizados por gente que conoce Vallarta.",
      },
    },
  },

  weddings: {
    eyebrow: "Bodas en BellView",
    title: "Digan *sí, acepto* sobre Puerto Vallarta.",
    lead:
      "Una boda íntima en las terrazas, con la bahía abajo y las campanas de la Parroquia encima. Nuestro equipo se ocupa de los detalles, del primer brindis al último baile.",
    stats: [
      { value: "140", label: "Invitados máximo" },
      { value: "4 h", label: "Barra libre incluida" },
      { value: "3", label: "Menús del chef" },
    ],
    features: [
      {
        n: "01",
        title: "El lugar",
        text: "Terrazas con vista a la bahía, al centro histórico y a la catedral.",
      },
      {
        n: "02",
        title: "Todo incluido",
        text: "Cena, barra libre, montaje y coordinación en una sola propuesta.",
      },
      {
        n: "03",
        title: "Preparativos",
        text: "En nuestras suites los novios y su familia se preparan para el gran día.",
      },
      {
        n: "04",
        title: "Música en vivo",
        text: "Un trío de violines toca en su ceremonia y en el cóctel.",
      },
    ],
    testimonial: {
      quote:
        "[Reseña provisional: reemplazar con una cita real de una pareja.] Cada detalle estuvo resuelto; solo tuvimos que disfrutar el atardecer con la gente que amamos.",
      author: "[Nombres de la pareja]",
      source: "Se casaron en BellView",
    },
    cta: "Solicitar propuesta de boda",
  },

  gallery: {
    eyebrow: "Galería",
    title: "Momentos en *BellView.*",
    filters: {
      all: "Todo",
      hotel: "Hotel",
      suites: "Suites",
      cappella: "La Cappella",
      weddings: "Bodas",
      privateDinners: "Cenas privadas",
    },
    open: "Abrir imagen: {alt}",
    close: "Cerrar",
    prev: "Imagen anterior",
    next: "Imagen siguiente",
    counter: "{current} de {total}",
  },

  gifts: {
    eyebrow: "Certificados de regalo",
    title: "Regale una velada *en BellView.*",
    lead: "Regale una cena en La Cappella o una noche en una de nuestras suites.",
    amountLabel: "Elija un monto (USD)",
    cardLabel: "Certificado de regalo",
    cta: "Solicitar certificado de {amount}",
    validity: "Vigencia de 3 meses a partir de la fecha de compra.",
    paymentsTitle: "Métodos de pago",
    payments: ["Tarjeta de crédito o débito", "Transferencia bancaria", "Depósito en México", "Bitcoin"],
    conciergeNote: "Certificado de regalo: {amount} USD",
  },

  goodToKnow: {
    eyebrow: "Bueno saber",
    title: "Antes de *su llegada.*",
    items: [
      {
        title: "Un edificio histórico",
        text: "BellView es una casa histórica con escaleras en todo el edificio y sin elevador. Si subir escaleras le resulta difícil, escríbanos antes de reservar y le recomendaremos la suite más adecuada.",
      },
      {
        title: "Las campanas de Guadalupe",
        text: "Nuestra vecina es la Parroquia de Nuestra Señora de Guadalupe, y sus campanas suenan a lo largo del día. A la mayoría de los huéspedes les encantan, pero si tiene el sueño ligero, avísenos.",
      },
    ],
  },

  concierge: {
    eyebrow: "Concierge",
    title: "Cuéntenos *lo que imagina.*",
    lead: "Envíenos su solicitud y nuestro concierge le responderá por WhatsApp, normalmente en pocas horas.",
    categoryLabel: "Quisiera consultar sobre",
    categories: {
      dinner: "Cena",
      privateDinner: "Cena privada",
      stay: "Hospedaje",
      wedding: "Boda",
      gift: "Regalo",
    },
    name: "Nombre completo",
    phone: "WhatsApp / Teléfono",
    email: "Correo electrónico",
    date: "Fecha preferida",
    guests: "Número de invitados",
    notes: "Notas",
    notesPlaceholder: "Celebraciones, necesidades alimentarias, la vista que sueña...",
    submit: "Enviar por WhatsApp",
    submitEmail: "Enviar por correo",
    emailFallback: "¿Prefiere correo?",
    emailLink: "Enviar por correo",
    weddingHint: "Para bodas recomendamos el correo: nuestro equipo de eventos le responderá con una propuesta detallada.",
    sending: "Enviando...",
    sent: "Gracias, {name}. Su solicitud ya está con nuestro concierge y le responderemos a {email} muy pronto.",
    sendFailed: "No pudimos enviar su mensaje en este momento. Intente de nuevo, use WhatsApp o",
    openMailApp: "abra su aplicación de correo",
    error: "Por favor agregue su nombre y un teléfono o correo.",
    emailError: "Por favor agregue su nombre y un correo válido para poder responderle.",
    privacy: "Solo usamos sus datos para responder a su solicitud.",
    direct: "O contáctenos directamente",
    message: {
      greeting: "Hola Concierge de BellView,",
      request: "Solicitud",
      name: "Nombre",
      phone: "Teléfono",
      email: "Correo",
      date: "Fecha",
      guests: "Invitados",
      notes: "Notas",
      subject: "Solicitud al concierge: {category}",
    },
  },

  findUs: {
    eyebrow: "Cómo llegar",
    title: "En el corazón *del viejo Vallarta.*",
    lead: "A unos pasos del Malecón y la Parroquia, subiendo por las calles empedradas de Gringo Gulch.",
    address: "Dirección",
    directions: "Abrir en Google Maps",
    phone: "Teléfono",
    whatsapp: "WhatsApp",
    email: "Correo",
    hours: "La Cappella",
    hoursValue: "Diario, 5–11 PM",
    mapTitle: "Mapa con la ubicación de BellView Historic Boutique Hotel en Puerto Vallarta",
    ctaTitle: "Vea el atardecer *desde BellView.*",
    ctaText: "Reserve una mesa al atardecer en La Cappella o quédese con nosotros en el centro histórico.",
    ctaReserve: "Reservar mesa",
    ctaStay: "Reservar suite",
  },

  footer: {
    tagline: "Hotel boutique histórico y La Cappella, en Gringo Gulch, Puerto Vallarta.",
    columns: { stay: "Hospedaje", cappella: "La Cappella", contact: "Contacto" },
    stayLinks: {
      suites: "Las Suites",
      amenities: "Durante su estancia",
      weddings: "Bodas",
      goodToKnow: "Bueno saber",
    },
    cappellaLinks: {
      reserve: "Reservar mesa",
      privateDinners: "Cenas privadas",
      gifts: "Certificados de regalo",
      gallery: "Galería",
    },
    rights: "Todos los derechos reservados.",
    backToTop: "Volver arriba",
  },
};
