import { media, type MediaItem } from "@/data/media";

/**
 * The seven suites. Names and descriptions live in locales/{en,es}.ts under `suites.items[id]`;
 * photos live in data/media.ts (`media.suites`, same order).
 */
export type SuiteView = "parroquia" | "bay" | "city";
export type SuiteId = "suite-1" | "suite-2" | "suite-3" | "suite-4" | "suite-5" | "suite-6" | "suite-7";

export type Suite = { id: SuiteId; view: SuiteView; image: MediaItem };

const views: Array<[SuiteId, SuiteView]> = [
  ["suite-1", "parroquia"],
  ["suite-2", "bay"],
  ["suite-3", "city"],
  ["suite-4", "bay"],
  ["suite-5", "city"],
  ["suite-6", "parroquia"],
  ["suite-7", "city"],
];

export const suites: Suite[] = views.map(([id, view], i) => ({ id, view, image: media.suites[i] }));
