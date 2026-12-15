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
        "Selección de muestra. El menú cambia con las temporadas; platillos y precios se confirman en el restaurante.",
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
        text: "La Cappella es un comedor exclusivo para adultos. Las mesas se reservan por 2.5 horas.",
      },
    ],
    testimonial: {
      quote:
        "[Reseña provisional: reemplazar con una cita real de un comensal.] El violín, las campanas y el atardecer sobre la bahía. Una noche que recordaremos por años.",
      author: "[Nombre del comensal]",
      source: "OpenTable",
    },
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
