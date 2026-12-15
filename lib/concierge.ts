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

export function scrollToConcierge(): void {
  document.getElementById("concierge")?.scrollIntoView({ behavior: "smooth", block: "start" });
}
