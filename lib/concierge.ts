/**
 * Tiny event bus so any button on the page ("Plan a private dinner", gift certificates,
 * suite enquiries...) can preselect a category in the Concierge form.
 */
export const conciergeCategories = ["dinner", "privateDinner", "stay", "wedding", "gift"] as const;
export type ConciergeCategory = (typeof conciergeCategories)[number];

export type ConciergePreset = { category: ConciergeCategory; notes?: string };

export const CONCIERGE_EVENT = "bellview:concierge";

export function presetConcierge(preset: ConciergePreset): void {
  window.dispatchEvent(new CustomEvent<ConciergePreset>(CONCIERGE_EVENT, { detail: preset }));
}

/**
 * On pages without the Concierge form (e.g. /la-cappella) the preset is stored for the next
 * page load and the visitor is sent to the home page form.
 */
const PENDING_KEY = "bellview:concierge-preset";

/** Presets the form on this page, or returns the URL of the home page form to navigate to. */
export function goToConcierge(preset: ConciergePreset): string | null {
  if (document.getElementById("concierge")) {
    presetConcierge(preset);
    return null;
  }
  try {
    sessionStorage.setItem(PENDING_KEY, JSON.stringify(preset));
  } catch {
    /* private mode: the form simply opens without a preset */
  }
  return `/${document.documentElement.lang || "en"}#concierge`;
}

/** Returns (and clears) a preset left by goToConcierge on another page. */
export function takePendingPreset(): ConciergePreset | null {
  try {
    const raw = sessionStorage.getItem(PENDING_KEY);
    if (!raw) return null;
    sessionStorage.removeItem(PENDING_KEY);
    const preset = JSON.parse(raw) as ConciergePreset;
    return (conciergeCategories as readonly string[]).includes(preset.category) ? preset : null;
  } catch {
    return null;
  }
}

export function scrollToConcierge(): void {
  document.getElementById("concierge")?.scrollIntoView({ behavior: "smooth", block: "start" });
}
