import { site } from "@/data/site";
import type { Locale } from "@/lib/i18n";

/** wa.me link with a pre-filled message. */
export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${site.whatsapp.number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function mailtoUrl(subject: string, body: string): string {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** OpenTable deep link (restaurant widget when `rid` is set, search otherwise). */
export function openTableUrl(opts: { date: string; time: string; covers: number; lang: Locale }) {
  const dateTime = `${opts.date}T${opts.time}`;
  const rid = site.openTable.rid;
  if (rid) {
    const params = new URLSearchParams({
      rid,
      restref: rid,
      datetime: dateTime,
      covers: String(opts.covers),
      lang: opts.lang === "es" ? "es-MX" : "en-US",
    });
    return `https://www.opentable.com/restref/client?${params.toString()}`;
  }
  const params = new URLSearchParams({
    dateTime,
    covers: String(opts.covers),
    term: "La Cappella Puerto Vallarta",
  });
  return `https://www.opentable.com/s?${params.toString()}`;
}

/** Hotel booking engine link, or a WhatsApp message while no engine is configured. */
export function stayUrl(opts: {
  checkIn: string;
  checkOut: string;
  adults: number;
  lang: Locale;
  fallbackMessage: string;
}): string {
  const template: string = site.bookingEngine.urlTemplate;
  if (template) {
    return template
      .replace("{checkIn}", opts.checkIn)
      .replace("{checkOut}", opts.checkOut)
      .replace("{adults}", String(opts.adults))
      .replace("{lang}", opts.lang);
  }
  return whatsappUrl(opts.fallbackMessage);
}

/** Opens an external URL in a new tab, falling back to same-tab navigation if blocked. */
export function openExternal(url: string): void {
  const win = window.open(url, "_blank", "noopener,noreferrer");
  if (!win) window.location.href = url;
}
