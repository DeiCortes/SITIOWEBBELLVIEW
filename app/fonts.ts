/**
 * Official BellView typefaces, shared by the [lang] layout and the global 404.
 *
 * - Baskerville (serif): titles, suite and dish names, quotes. Loaded as "Baskervville"
 *   (Google Fonts), a faithful revival of John Baskerville's type, drawn for display sizes.
 * - Futura PT Book (sans): body, navigation, buttons, labels, prices, dates and forms.
 *   Futura PT is a commercial font (ParaType), so the repo has no files for it yet. Until they
 *   are added, "Jost" (Google Fonts, a geometric sans modelled on Futura) stands in under the
 *   same CSS variable, `--font-futura-pt`, so nothing else changes when the real files arrive.
 *
 * To switch to the licensed Futura PT:
 *   1. Put the web fonts in `app/fonts/` (next/font/local resolves paths from this file), e.g.
 *      FuturaPT-Book.woff2, FuturaPT-BookObl.woff2, FuturaPT-Demi.woff2.
 *   2. Replace the `Jost(...)` block below with the commented `localFont(...)` block.
 *   3. Run `npm run build`: a missing file fails the build, so add the files before switching.
 */
import { Baskervville, Jost } from "next/font/google";
// import localFont from "next/font/local";

export const serif = Baskervville({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-baskerville",
  display: "swap",
});

export const sans = Jost({
  subsets: ["latin", "latin-ext"],
  variable: "--font-futura-pt",
  display: "swap",
});

// export const sans = localFont({
//   src: [
//     { path: "./fonts/FuturaPT-Book.woff2", weight: "400", style: "normal" },
//     { path: "./fonts/FuturaPT-BookObl.woff2", weight: "400", style: "italic" },
//     { path: "./fonts/FuturaPT-Demi.woff2", weight: "600", style: "normal" },
//   ],
//   variable: "--font-futura-pt",
//   display: "swap",
//   fallback: ["Futura", "Century Gothic", "system-ui", "sans-serif"],
// });

/** Class names that expose both CSS variables on <html>. */
export const fontVariables = `${serif.variable} ${sans.variable}`;
