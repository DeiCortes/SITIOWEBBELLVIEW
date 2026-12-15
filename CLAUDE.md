@AGENTS.md

# BellView Historic Boutique Hotel & La Cappella: sitio web

Sitio bilingüe (EN por defecto / ES) del hotel boutique BellView y su restaurante La Cappella
(Miramar 363 B, Gringo Gulch, Centro, Puerto Vallarta, Jal. 48300). Es una sola página larga
con anclas por sección, prerenderizada estáticamente para `/en` y `/es`.

## Stack

- **Next.js 16.5** (App Router, Turbopack, `cacheComponents` + `partialPrefetching` activados)
- **React 19.3**, **TypeScript** estricto
- **Tailwind CSS 4.3** (configuración en CSS con `@theme`, sin `tailwind.config`)
- **lucide-react** para iconografía
- Fuentes vía `next/font/google`: Cormorant Garamond (serif) + Plus Jakarta Sans (sans)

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
  global-not-found.tsx  404 para URLs fuera de /en y /es (experimental.globalNotFound)
  globals.css           Tokens de diseño (@theme) y clases de componentes (.btn, .eyebrow, ...)
  icon.svg              Favicon
components/
  layout/               Header (top bar + navbar sticky + menú móvil + selector EN·ES), Footer, Logo
  sections/             Una sección por archivo; las interactivas tienen un "*.tsx" cliente aparte
  ui/                   Primitivas: Emphasis, Reveal, SectionHeading, Modal, ConciergeLink, Testimonial
  StructuredData.tsx    JSON-LD schema.org (Hotel + Restaurant)
data/
  media.ts              TODAS las fotos (src + alt EN/ES) y la galería con categorías
  site.ts               Datos del negocio e integraciones (teléfono, WhatsApp, OpenTable, motor de reservas)
  menus.ts              Menús de La Cappella (muestras + pdfUrl/externalUrl)
  suites.ts             Las 7 suites (id, vista, imagen); textos en locales
  navigation.ts         Enlaces del menú principal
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
- El selector EN · ES conserva el `#hash` de la sección actual.

## Sistema de diseño

Estética: lujo histórico boutique, editorial, romántico y cálido (arquitectura colonial, arte sacro,
azulejos, atardeceres frente a la Parroquia de Guadalupe).

### Paleta (tokens en `app/globals.css` → `@theme`)

| Token            | Hex       | Uso                                                       |
| ---------------- | --------- | --------------------------------------------------------- |
| `ivory`          | `#FAF7F2` | Fondo principal                                           |
| `cream`          | `#F3EDE4` | Fondo alterno de secciones                                |
| `sand`           | `#E6DCCD` | Bordes, divisores, líneas de campos                       |
| `charcoal`       | `#1C1917` | Texto principal, secciones nocturnas, footer              |
| `muted`          | `#6B625A` | Texto secundario sobre fondos claros                      |
| `gold`           | `#B48A5A` | Acento: botón primario, iconos, ornamentos                |
| `gold-light`     | `#D3B48C` | Acentos y cursivas sobre fondos oscuros                   |
| `terracotta`     | `#9A6B3E` | Eyebrows, cursivas enfáticas y hover sobre fondos claros  |

Contraste: `gold` sobre ivory no alcanza AA para texto pequeño; para texto chico sobre fondo
claro usar `terracotta` o `muted`. `gold` es para iconos, botones (con texto charcoal) y decoración.

Ritmo de fondos de secciones (alternar para separar): hero (foto) → cream → ivory → charcoal →
ivory → cream → ivory → cream → ivory → charcoal → ivory → cream → ivory → CTA (foto) → charcoal.

### Tipografía

- `font-serif` (Cormorant Garamond): títulos (`.display`), cifras, citas, nombres de platillos.
  Cursiva para enfatizar palabras clave.
- `font-sans` (Plus Jakarta Sans): cuerpo, UI, botones.
- Eyebrows / etiquetas: sans, 0.62–0.7rem, mayúsculas, `tracking` 0.16–0.28em, peso 600.

### Clases de componentes (`@layer components`)

`.container-x` (ancho máx. 82rem), `.section` (padding vertical), `.eyebrow`, `.display`, `.lead`,
`.btn` + `.btn-primary` | `.btn-dark` | `.btn-outline` | `.btn-outline-light` + `.btn-sm`,
`.field-label`, `.field-input`, `.link-line` (subrayado animado), `.azulejo` (patrón de azulejo),
`.reveal` (animación al hacer scroll), `.carousel-track`, `.scrollbar-none`, `dialog.modal`.

### Movimiento

Sutil y rápido: `ease-(--ease-luxe)` (cubic-bezier(0.22,1,0.36,1)), 0.3–0.9s. Entradas con
`<Reveal>` (IntersectionObserver, una sola vez), zoom lento del hero, hover de imágenes a `scale-105`.
Todo se desactiva con `prefers-reduced-motion`.

## Convenciones de código

- Server Components por defecto; `"use client"` solo en componentes con estado o eventos
  (Header, ReservationWidget, MenuLauncher, SuitesCarousel, GalleryGrid, GiftCertificates,
  ConciergeForm, Modal, Reveal, ConciergeLink).
- Imágenes siempre con `next/image`, `fill` + `sizes` + `object-cover` dentro de un contenedor
  con relación de aspecto. La imagen LCP (hero) usa `preload` + `fetchPriority="high"`
  (`priority` está obsoleto en esta versión).
- No usar `new Date()` en Server Components (Cache Components lo prohíbe en prerender); las fechas
  "de hoy" se calculan en cliente (ver `minToday` en ReservationWidget). El año del copyright está
  en `data/site.ts`.
- No llamar `setState` de forma síncrona dentro de `useEffect` (regla `react-hooks` del lint);
  para estado derivado del navegador usar `useSyncExternalStore` (ver scroll en Header).
- Modales: `<Modal>` sobre `<dialog>` nativo (trampa de foco, Esc y fondo inerte incluidos).
- Accesibilidad: cada sección tiene `id` (ancla) y `aria-labelledby` apuntando a su `<h2>`;
  pestañas con roles `tablist`/`tab`/`tabpanel`; radios visuales con `input.sr-only`.
- Alias de imports: `@/` = raíz del proyecto.

## Integraciones

- **OpenTable** (`data/site.ts → openTable.rid`): con `rid` vacío, "Find a table" abre una
  búsqueda en OpenTable con fecha/hora/personas. Con el ID del restaurante, abre su widget directo.
- **Motor de reservas del hotel** (`bookingEngine.urlTemplate`, placeholders `{checkIn}`,
  `{checkOut}`, `{adults}`, `{lang}`): con plantilla vacía, "Check availability" abre WhatsApp
  con las fechas prellenadas.
- **Concierge → WhatsApp**: el formulario arma el mensaje y abre
  `https://wa.me/523223043311?text=...`; alternativa por `mailto:vipservice@bellviewhotelboutique.com`.
- **Preselección del Concierge**: cualquier botón puede usar `<ConciergeLink category="..." notes="...">`
  (o `presetConcierge()` de `lib/concierge.ts`). Categorías: `dinner`, `privateDinner`, `stay`,
  `wedding`, `gift`.
- **Menús**: en `data/menus.ts`, `pdfUrl` (por idioma, p. ej. `/menus/dinner-en.pdf` en `/public`)
  o `externalUrl` muestran un botón en el modal.
- **Mapa**: iframe de Google Maps sin API key (`site.maps.embed`).

## Contenido pendiente de reemplazar

1. Fotos: todas en `data/media.ts` (placeholders de Unsplash). Poner archivos en
   `/public/images/...`, cambiar `src` y actualizar `alt` EN/ES. Al terminar, eliminar
   `images.remotePatterns` de `next.config.ts`.
2. Nombres y descripciones reales de las 7 suites (`locales/*.ts → suites.items`) y su vista
   (`data/suites.ts`).
3. Reseñas reales (`cappella.testimonial`, `weddings.testimonial`), entre corchetes hoy.
4. Menús reales (PDF o enlace) en `data/menus.ts`.
5. OpenTable `rid` y URL del motor de reservas en `data/site.ts`.
6. Logo oficial (hoy es un logotipo tipográfico en `components/layout/Logo.tsx`).
