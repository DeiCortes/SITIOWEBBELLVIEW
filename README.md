# BellView Historic Boutique Hotel & La Cappella

Sitio web bilingüe (EN / ES) de BellView Historic Boutique Hotel y su restaurante La Cappella,
en Puerto Vallarta.

## Requisitos

- Node.js 20.9 o superior (probado con Node 26)

## Uso

```bash
npm install
npm run dev
```

Abrir http://localhost:3000: redirige a `/en`. La versión en español está en `/es`.

## Dónde cambiar cada cosa

| Qué                                          | Archivo                         |
| -------------------------------------------- | ------------------------------- |
| Fotos (hero, suites, galería...)             | `data/media.ts`                 |
| Textos en inglés / español                   | `locales/en.ts`, `locales/es.ts`|
| Teléfono, WhatsApp, correo, OpenTable, hotel | `data/site.ts`                  |
| Menús de La Cappella (y PDFs)                | `data/menus.ts`                 |
| Colores y tipografía                         | `app/globals.css`               |

La arquitectura y las convenciones están documentadas en [CLAUDE.md](CLAUDE.md).
