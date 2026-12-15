import { media, type MediaItem } from "@/data/media";

/**
 * The hotel's 7 rooms, presented by category only. Individual room names are deliberately not
 * shown on the site (nor stored here): each card shows the category, how many rooms it has and
 * its description (locales/{en,es}.ts → `suites.items[id]`).
 *
 * Distribution confirmed by management: Master Suite 1 · Jr Suite 1 · Deluxe Superior 2 · Deluxe 3.
 * The photo of each category is provisional until the hotel confirms which room each shows.
 */
export type SuiteCategoryId = "master" | "junior" | "deluxeSuperior" | "deluxe";

export type SuiteCategory = { id: SuiteCategoryId; units: number; image: MediaItem };

export const suiteCategories: SuiteCategory[] = [
  { id: "master", units: 1, image: media.suites[0] },
  { id: "junior", units: 1, image: media.suites[1] },
  { id: "deluxeSuperior", units: 2, image: media.suites[5] },
  { id: "deluxe", units: 3, image: media.suites[4] },
];

/** 7: shown in the section's summary; keep it in sync with the welcome stat and StructuredData. */
export const totalRooms = suiteCategories.reduce((sum, c) => sum + c.units, 0);
