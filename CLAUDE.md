@AGENTS.md

# BellView Historic Boutique Hotel & La Cappella: sitio web

Sitio bilingüe (EN por defecto / ES) del hotel boutique BellView y su restaurante La Cappella
(Miramar 363 B, Gringo Gulch, Centro, Puerto Vallarta, Jal. 48300). Son dos páginas prerenderizadas
estáticamente por idioma: la home (`/en`, `/es`), larga y con anclas por sección, y la página del
restaurante (`/en/la-cappella`, `/es/la-cappella`).

## Stack

- **Next.js 16.5** (App Router, Turbopack, `cacheComponents` + `partialPrefetching` activados)
- **React 19.3**, **TypeScript** estricto
- **Tailwind CSS 4.3** (configuración en CSS con `@theme`, sin `tailwind.config`)
- **lucide-react** para iconografía
- Tipografías oficiales en `app/fonts.ts`: Baskerville (serif, cargada como `Baskervville` de Google) +
  Futura PT Book (sans; mientras no haya archivos con licencia la sustituye `Jost` de Google bajo la
  misma variable `--font-futura-pt`; el bloque `next/font/local` para `app/fonts/FuturaPT-*.woff2` está
  comentado ahí)

Esta versión de Next.js tiene APIs distintas a versiones anteriores: consultar
`node_modules/next/dist/docs/` antes de usar una API nueva (ver AGENTS.md).

## Comandos

```bash
npm run dev        # http://localhost:3000 (redirige a /en)
npm run build      # build de producción; debe terminar sin errores
npm run lint       # ESLint (eslint-config-next core-web-vitals + typescript)
npm run typecheck  # next typegen + tsc --noEmit
```

Antes de dar un cambio por terminado: `npm run lint && npm run typecheck && npm run build`.

## Estructura

```
app/
  [lang]/layout.tsx     Layout raíz por idioma: <html lang>, fuentes, metadata, generateStaticParams
  [lang]/page.tsx       Página principal: compone todas las secciones en orden
  [lang]/la-cappella/page.tsx  Página del restaurante (hero + OpenTable, experiencia, menús en pestañas,
                        cenas privadas, políticas + FAQ, galería, reseña, mapa)
  actions/concierge.ts  Server Action: envía el formulario Concierge por correo (SMTP)
  global-not-found.tsx  404 para URLs fuera de /en y /es (experimental.globalNotFound)
  globals.css           Tokens de diseño (@theme) y clases de componentes (.btn, .eyebrow, ...)
  icon.svg              Favicon
components/
  layout/               Header (top bar + navbar sticky + menú móvil + selector EN·ES), Footer, Logo
  sections/             Una sección por archivo; las interactivas tienen un "*.tsx" cliente aparte
  cappella/             Secciones de /la-cappella (CappellaSections) y menús en pestañas (CappellaMenus, cliente)
  ui/                   Primitivas: Emphasis, Reveal, SectionHeading, Modal, ConciergeLink, Testimonial
  StructuredData.tsx    JSON-LD schema.org (Hotel + Restaurant)
data/
  media.ts              TODAS las fotos (src + alt EN/ES) y la galería con categorías
  site.ts               Datos del negocio e integraciones (teléfono, WhatsApp, OpenTable, motor de reservas)
  cappella-menus.ts     Menús completos de La Cappella transcritos de los PDFs (platillos, vinos, precios MXN)
  menus.ts              Vista previa de cada menú para los modales de la home (toma de cappella-menus) + pdfUrl
  suites.ts             4 categorías de habitación (unidades + imagen; suman 7); textos en locales
  navigation.ts         Enlaces del menú principal ("/la-cappella" = página; "#x" = sección de la home)
lib/
  i18n.ts               locales, getDictionary, isLocale, fmt(), tipo Localized
  booking.ts            URLs de OpenTable, motor del hotel, wa.me y mailto
  concierge.ts          Bus de eventos para preseleccionar categoría en el formulario Concierge
  utils.ts              cn(), fechas ISO, formatUSD()
locales/
  en.ts                 Diccionario inglés (fuente de verdad del tipo Dictionary)
  es.ts                 Diccionario español (tipado como Dictionary: misma forma obligatoria)
```

## Internacionalización

- Rutas por subruta: `/en` y `/es`. `/` redirige a `/en` (`redirects()` en next.config.ts).
- Ambos idiomas se generan en build (`generateStaticParams`), así que no hay cambio de idioma
  en cliente ni parpadeo de hidratación. Con Cache Components **no** se usa `dynamicParams`;
  los idiomas desconocidos llaman a `notFound()`.
- Los Server Components reciben `t` (el diccionario o una parte) y `lang` por props. A los
  Client Components se les pasa solo la parte del diccionario que necesitan (datos serializables:
  **no** poner funciones en los diccionarios).
- Convenciones de texto en los diccionarios:
  - `*palabra*` → cursiva serif enfática (renderizada por `<Emphasis>`).
  - `{variable}` → interpolación con `fmt(template, vars)`.
  - `[Texto entre corchetes]` → contenido provisional que debe reemplazarse (nombres reales de
    suites, reseñas reales de huéspedes). **No inventar reseñas ni presentarlas como reales.**
- Al agregar una clave: añadirla en `en.ts` y TypeScript exigirá la traducción en `es.ts`.
- El selector EN · ES conserva la página y el `#hash` actuales (`/en/la-cappella` ↔ `/es/la-cappella`).
- `<ConciergeLink>` en una página sin formulario (p. ej. /la-cappella) guarda la preselección en
  `sessionStorage` y lleva a `/{lang}#concierge`, donde el formulario la aplica.

## Sistema de diseño

Identidad oficial de BellView Hotel Boutique: blanco limpio, rojo vino institucional y tipografía
serif editorial. **No usar tonos café, beige oscuro, mostaza ni dorado.**

### Paleta institucional (tokens en `app/globals.css` → `@theme`)

| Token        | Hex       | Uso                                                                      |
| ------------ | --------- | ------------------------------------------------------------------------ |
| `wine`       | `#6E1418` | Color de marca: botones primarios, títulos, navegación, acentos, franjas |
| `wine-dark`  | `#520E11` | Hover, franjas oscuras (certificados, footer)                            |
| `blush`      | `#F6EEEE` | Fondo muy tenue para iconos                                              |
| `white`      | `#FFFFFF` | Fondo principal, navbar, texto sobre video o franjas vino                |
| `pearl`      | `#FAF8F7` | Fondo de bloques secundarios                                             |
| `line`       | `#E9E4E3` | Divisores, bordes, subrayado de campos                                   |
| `ink`        | `#1F1F1F` | Párrafos de lectura                                                      |
| `muted`      | `#5C5757` | Etiquetas y texto secundario pequeño                                     |

- `.display` (títulos serif) es vino por defecto; sobre fondos vino o video añadir `text-white`.
- Sobre `bg-wine` / `bg-wine-dark` todo el texto, iconos y botones van en blanco
  (`.btn-light` / `.btn-outline-light`). Nunca vino sobre vino.
- Overlays de imagen: negro neutro (`from-black/..`), nunca tonos cálidos.

Jerarquía de la home (el dominio es del hotel): **el hotel va primero**. Hero centrado en BellView con
"Book your stay" → `#reserve`, donde la pestaña **Stay** es la primera y la activa por defecto (Dine es
la segunda). Orden: Welcome → Suites → Amenities → La Cappella (resumen + botón a `/la-cappella`; las
políticas del restaurante viven solo en esa página) → Private Dinners → Weddings → Gallery → Gifts →
Good to Know → Concierge → Find Us. El menú principal sigue ese orden (Suites antes que La Cappella).

Ritmo de fondos: top bar blanca → navbar blanca (sticky) → hero (video) → **franja vino**
(reservas + distinciones) → Welcome white → Suites pearl → Amenities white → La Cappella pearl →
Private Dinners white → Weddings pearl → Gallery white → wine-dark (certificados) → white → pearl →
white → footer wine-dark + barra inferior wine. Al mover una sección, ajustar su fondo para que alterne.

### Logo

`/public/logos/bellview-logo-hd.png` (escudo con corona, PNG transparente, 522×400, tomado del sitio
Wix; `bellview-logo.png` de 102×80 queda como respaldo; ruta y tamaño en `site.logo`). Se usa con
`<Logo />` (`components/layout/Logo.tsx`); `variant="light"` lo vuelve blanco con un filtro CSS
para fondos vino (footer). Si falta el archivo, cae a un logotipo de texto.
### Tipografía

- `font-serif` (Baskerville, `--font-baskerville`): títulos (`.display`), cifras editoriales, citas,
  nombres de suites y platillos.
  Cursiva para enfatizar palabras clave.
- `font-sans` (Futura PT Book, `--font-futura-pt`): cuerpo, navegación, botones, etiquetas, precios,
  fechas y formularios. Su x-height es baja: no bajar el cuerpo de lectura de ~0.95rem.
- Eyebrows / etiquetas: sans, 0.62–0.7rem, mayúsculas, `tracking` 0.16–0.28em, peso 600.

### Clases de componentes (`@layer components`)

`.container-x` (ancho máx. 82rem), `.section` (padding vertical), `.eyebrow`, `.display`, `.lead`,
`.btn` + `.btn-primary` (vino) | `.btn-dark` (vino oscuro, estado seleccionado) | `.btn-outline` | `.btn-light` | `.btn-outline-light` + `.btn-sm`,
`.field-label`, `.field-input`, `.link-line` (subrayado animado), `.azulejo` / `.azulejo-light` (patrón de azulejo),
`.reveal` (animación al hacer scroll), `.carousel-track`, `.scrollbar-none`, `dialog.modal`.

### Movimiento

Sutil y rápido: `ease-(--ease-luxe)` (cubic-bezier(0.22,1,0.36,1)), 0.3–0.9s. Entradas con
`<Reveal>` (IntersectionObserver, una sola vez), hover de imágenes a `scale-105`. El video del hero se pausa con reduced motion.
Todo se desactiva con `prefers-reduced-motion`.

## Convenciones de código

- Server Components por defecto; `"use client"` solo en componentes con estado o eventos
  (Header, ReservationWidget, MenuLauncher, SuitesCarousel, GalleryGrid, GiftCertificates,
  ConciergeForm, Modal, Reveal, ConciergeLink, HeroVideo, Photo, Logo).
- Fotos siempre con `<Photo>` (`components/ui/Photo.tsx`, envoltorio de `next/image`) con `fill` +
  `sizes` + `object-cover` dentro de un contenedor con relación de aspecto. Si el archivo no existe
  muestra un marcador con la ruta esperada. Solo archivos locales de `/public` (no hay
  `remotePatterns`). `priority` está obsoleto en esta versión: usar `preload`.
- Hero: `<HeroVideo>` con `/video/hero.mp4` (H.264) y póster `/images/hero/hero-aerial.jpg`.
- No usar `new Date()` en Server Components (Cache Components lo prohíbe en prerender); las fechas
  "de hoy" se calculan en cliente (ver `minToday` en ReservationWidget). El año del copyright está
  en `data/site.ts`.
- No llamar `setState` de forma síncrona dentro de `useEffect` (regla `react-hooks` del lint);
  para estado derivado del navegador usar `useSyncExternalStore` (ver scroll en Header).
- Modales: `<Modal>` sobre `<dialog>` nativo (trampa de foco, Esc y fondo inerte incluidos).
- Accesibilidad: cada sección tiene `id` (ancla) y `aria-labelledby` apuntando a su `<h2>`;
  pestañas con roles `tablist`/`tab`/`tabpanel`; radios visuales con `input.sr-only`.
- Alias de imports: `@/` = raíz del proyecto.

## Medios (`public/`)

```
public/logos/bellview-logo-hd.png   Escudo oficial (alta resolución)
public/video/hero.mp4               Video del hero (H.264, sin audio, faststart), versionado en git
public/video/hero.mov               Original HEVC (ignorado por git; Chrome/Firefox en Windows no lo reproducen)
public/menus/*.pdf                  Menús reales (dinner, wine, cocktails, desserts, special) bajados de Wix
public/images/hero/                 hero-aerial.jpg (póster del video, fotograma de hero.mov)
public/images/hotel/                vistas, alberca, room service, concierge, arte sacro…
public/images/lacappella/           restaurante, menu-*.jpg (fotos de cada menú), pd-* (cenas privadas)
public/images/suites/               suite-1.jpg … suite-7.jpg (+ suite-extra-*)
public/images/weddings/             ceremony, reception, couple, details + extras de galería
public/images/weddings/boda-NN.jpg  Bodas reales, sin datos ni EXIF: mosaico de la sección Weddings (media.weddings) +
                                    cuadrícula weddingPhotos (8 visibles + "ver todas"); boda-24…27 son posts con texto, sin usar; los originales
                                    con nombre quedan solo en local, en media-originals/ (ignorada por git)
public/images/gallery/              libre para fotos solo de galería
```

Las fotos vienen del sitio Wix actual en resolución original (y algunas del prototipo en Railway),
recodificadas a JPG de máx. 2400 px sin EXIF. Para repetir la importación o cambiar qué foto va
dónde: `scripts/media-import/` (crawl.mjs → download.mjs → convert.ps1, mapa en `map.json`).

Para convertir un video nuevo:
`ffmpeg -i entrada.mov -an -c:v libx264 -preset slow -crf 25 -pix_fmt yuv420p -movflags +faststart public/video/hero.mp4`.

## Integraciones

- **OpenTable**: `site.openTable.rid = "984736"` (La Cappella). "Find a table" abre el widget con
  fecha, hora y personas. Con `rid` vacío abriría una búsqueda en OpenTable.
- **Motor de reservas**: Direct-Book (`site.bookingEngine.urlTemplate`, placeholders `{checkIn}`,
  `{checkOut}`, `{adults}`, `{lang}`). Con plantilla vacía, "Check availability" abre WhatsApp.
- **Redes**: `site.social` (Instagram, Facebook, TikTok) → `components/ui/SocialIcons.tsx`.- **Concierge → WhatsApp**: el formulario arma el mensaje y abre
  `https://wa.me/523223043311?text=...`.
- **Concierge → correo**: "Enviar por correo" (botón principal cuando se elige *Boda*; enlace en las
  demás categorías) llama a la Server Action `app/actions/concierge.ts`, que envía el correo por SMTP
  (nodemailer) a `vipservice@bellviewhotelboutique.com` con Reply-To del cliente. Variables en
  `.env.local` (ver `.env.example`): `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, opcionales
  `SMTP_FROM`, `CONCIERGE_EMAIL_TO`. Sin SMTP configurado cae a `mailto:`. Incluye honeypot y límite de
  5 envíos / 10 min por IP. Requiere desplegar con servidor Node (no `output: "export"`).
- **Llave MICHELIN**: emblema oficial en `/public/logos/michelin-key.png` (extraído del distintivo
  MICHELIN 2025 del hotel), usado en el badge del hero (`hero.badge`: 2024 · 2025 · 2026).
- **Preselección del Concierge**: cualquier botón puede usar `<ConciergeLink category="..." notes="...">`
  (o `presetConcierge()` de `lib/concierge.ts`). Categorías: `dinner`, `privateDinner`, `stay`,
  `wedding`, `gift`.
- **Menús**: en `data/menus.ts`, `pdfUrl` (por idioma; hoy `/menus/<menú>.pdf`, el mismo archivo en
  EN y ES) o `externalUrl` muestran un botón en el modal.
- **Mapa**: iframe de Google Maps sin API key (`site.maps.embed`).

## Contenido pendiente de reemplazar

1. Habitaciones: se muestran **por categoría, nunca por nombre** (no escribir los nombres individuales en
   la interfaz ni en el código; el repo es público). 7 en total: Master Suite 1 · Jr Suite 1 · Deluxe Superior 2 ·
   Deluxe 3 (`data/suites.ts`). Faltan datos reales por categoría (tamaño, vista, terraza, ocupación) para
   ampliar `suites.items`, y confirmar qué foto corresponde a cada categoría.
2. Reseñas reales: `weddings.testimonial` sigue entre corchetes. La Cappella usa la única reseña real
   del sitio Wix (Sam E.); agregar más reseñas reales cuando existan.
   Menús: al cambiar un PDF en `public/menus/`, actualizar `data/cappella-menus.ts` (el menú
   "special" es la cena de Año Nuevo 2026: reemplazarlo después del 31 de diciembre).
   Portal de vinos: pegar la URL en `site.winePortal.url` (vacío = abre el PDF de vinos).
4. Fotos en baja resolución (1000 px) que convendría reemplazar: `hotel/concierge.jpg`,
   `suites/suite-extra-2.jpg`, `weddings/tower-embrace|kiss|stairs|bride-bw|bride-tower.jpg`.
5. Logo en SVG (hoy PNG 522×400).