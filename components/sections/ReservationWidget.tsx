"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowRight, BedDouble, UtensilsCrossed } from "lucide-react";
import { site } from "@/data/site";
import { openExternal, openTableUrl, stayUrl } from "@/lib/booking";
import { fmt, type Dictionary, type Locale } from "@/lib/i18n";
import { addDaysISO, cn, todayISO } from "@/lib/utils";

type Tab = "dine" | "stay";

/** 17:30 → "5:30 PM" (EN) or "17:30" (ES). Deterministic, so SSR and client match. */
function formatTime(time: string, lang: Locale): string {
  if (lang === "es") return time;
  const [h, m] = time.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
}

/** Sets `min` to today on mount. Done via ref (not a prop) to avoid server/client date mismatches. */
const minToday = (el: HTMLInputElement | null) => {
  if (el) el.min = todayISO();
};

/**
 * Dual reservation widget (stay via the booking engine, default tab / dinner via OpenTable).
 * `dineOnly` renders just the OpenTable form, with its own title, CTA and note (La Cappella page).
 */
export function ReservationWidget({
  lang,
  t,
  dineOnly,
}: {
  lang: Locale;
  t: Dictionary["booking"];
  dineOnly?: { title: string; cta: string; note: string };
}) {
  // The hotel leads: Stay is the default tab. `dineOnly` (La Cappella page) always shows the dine form.
  const [tab, setTab] = useState<Tab>(dineOnly ? "dine" : "stay");
  const [error, setError] = useState<string | null>(null);
  const id = useId();

  // Dine
  const [date, setDate] = useState("");
  const [time, setTime] = useState<string>("19:00");
  const [covers, setCovers] = useState(2);

  // Stay
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState(2);

  const selectTab = (next: Tab) => {
    setTab(next);
    setError(null);
  };

  const submitDine = (event: FormEvent) => {
    event.preventDefault();
    if (!date) return setError(t.errors.date);
    setError(null);
    openExternal(openTableUrl({ date, time, covers, lang }));
  };

  const submitStay = (event: FormEvent) => {
    event.preventDefault();
    if (!checkIn || !checkOut) return setError(t.errors.dates);
    if (checkOut <= checkIn) return setError(t.errors.order);
    setError(null);
    const adultsLabel = fmt(adults === 1 ? t.adultOne : t.adultOther, { n: adults });
    openExternal(
      stayUrl({
        checkIn,
        checkOut,
        adults,
        lang,
        fallbackMessage: fmt(t.stayMessage, { checkIn, checkOut, adults: adultsLabel }),
      }),
    );
  };

  const tabs: Array<{ key: Tab; label: string; Icon: typeof BedDouble }> = [
    { key: "stay", label: t.tabs.stay, Icon: BedDouble },
    { key: "dine", label: t.tabs.dine, Icon: UtensilsCrossed },
  ];

  return (
    <div className="bg-white text-ink shadow-[0_30px_60px_-30px_rgb(0_0_0/0.55)]">
      {dineOnly ? (
        <h2 className="flex items-center gap-2.5 border-b border-line px-6 py-4 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-wine sm:px-7 lg:px-9">
          <UtensilsCrossed aria-hidden className="size-4" />
          {dineOnly.title}
        </h2>
      ) : (
      <div role="tablist" aria-label={t.label} className="grid grid-cols-2 border-b border-line lg:flex lg:px-3">
        {tabs.map(({ key, label, Icon }) => {
          const active = tab === key;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              id={`${id}-tab-${key}`}
              aria-selected={active}
              aria-controls={`${id}-panel-${key}`}
              onClick={() => selectTab(key)}
              className={cn(
                "relative flex items-center justify-center gap-2 px-3 py-4 lg:px-6 text-[0.64rem] font-semibold uppercase tracking-[0.16em] transition-colors sm:text-[0.68rem]",
                active ? "text-wine" : "text-muted hover:text-wine",
              )}
            >
              <Icon aria-hidden className={cn("size-4", active ? "text-wine" : "opacity-60")} />
              {label}
              <span
                aria-hidden
                className={cn(
                  "absolute inset-x-6 -bottom-px h-0.5 bg-wine transition-transform duration-500 ease-(--ease-luxe)",
                  active ? "scale-x-100" : "scale-x-0",
                )}
              />
            </button>
          );
        })}
      </div>
      )}

      <div className="p-6 sm:p-7 lg:px-9 lg:py-7">
        {tab === "dine" ? (
          <form
            role={dineOnly ? undefined : "tabpanel"}
            id={`${id}-panel-dine`}
            aria-labelledby={dineOnly ? undefined : `${id}-tab-dine`}
            onSubmit={submitDine}
            noValidate
            className="lg:grid lg:grid-cols-[1fr_auto] lg:items-end lg:gap-x-10"
          >
            <div className="grid grid-cols-2 gap-x-5 gap-y-5 sm:grid-cols-3">
              <div className="col-span-2 sm:col-span-1">
                <label htmlFor={`${id}-date`} className="field-label">
                  {t.date}
                </label>
                <input
                  ref={minToday}
                  id={`${id}-date`}
                  type="date"
                  className="field-input"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>
              <div>
                <label htmlFor={`${id}-time`} className="field-label">
                  {t.time}
                </label>
                <select id={`${id}-time`} className="field-input" value={time} onChange={(e) => setTime(e.target.value)}>
                  {site.dining.times.map((slot) => (
                    <option key={slot} value={slot}>
                      {formatTime(slot, lang)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor={`${id}-party`} className="field-label">
                  {t.party}
                </label>
                <select
                  id={`${id}-party`}
                  className="field-input"
                  value={covers}
                  onChange={(e) => setCovers(Number(e.target.value))}
                >
                  {site.dining.partySizes.map((n) => (
                    <option key={n} value={n}>
                      {fmt(t.partyOption, { n })}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <WidgetFooter error={error} note={dineOnly?.note ?? t.dineNote} cta={dineOnly?.cta ?? t.findTable} />
          </form>
        ) : (
          <form
            role="tabpanel"
            id={`${id}-panel-stay`}
            aria-labelledby={`${id}-tab-stay`}
            onSubmit={submitStay}
            noValidate
            className="lg:grid lg:grid-cols-[1fr_auto] lg:items-end lg:gap-x-10"
          >
            <div className="grid grid-cols-2 gap-x-5 gap-y-5 sm:grid-cols-3">
              <div>
                <label htmlFor={`${id}-in`} className="field-label">
                  {t.checkIn}
                </label>
                <input
                  ref={minToday}
                  id={`${id}-in`}
                  type="date"
                  className="field-input"
                  value={checkIn}
                  onChange={(e) => {
                    const value = e.target.value;
                    setCheckIn(value);
                    if (value && (!checkOut || checkOut <= value)) setCheckOut(addDaysISO(value, 1));
                  }}
                  required
                />
              </div>
              <div>
                <label htmlFor={`${id}-out`} className="field-label">
                  {t.checkOut}
                </label>
                <input
                  ref={minToday}
                  id={`${id}-out`}
                  type="date"
                  className="field-input"
                  min={checkIn ? addDaysISO(checkIn, 1) : undefined}
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  required
                />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label htmlFor={`${id}-adults`} className="field-label">
                  {t.adults}
                </label>
                <select
                  id={`${id}-adults`}
                  className="field-input"
                  value={adults}
                  onChange={(e) => setAdults(Number(e.target.value))}
                >
                  {site.stay.adults.map((n) => (
                    <option key={n} value={n}>
                      {fmt(n === 1 ? t.adultOne : t.adultOther, { n })}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <WidgetFooter error={error} note={t.stayNote} cta={t.checkAvailability} />
          </form>
        )}
      </div>
    </div>
  );
}

function WidgetFooter({ error, note, cta }: { error: string | null; note: string; cta: string }) {
  return (
    <>
      <button type="submit" className="btn btn-primary mt-6 w-full sm:w-auto lg:mt-0 lg:min-h-[3.25rem] lg:px-8">
        {cta}
        <ArrowRight aria-hidden className="size-4" />
      </button>
      <p
        className={cn("mt-4 text-xs leading-relaxed lg:col-span-2", error ? "font-semibold text-wine" : "text-muted")}
        role={error ? "alert" : undefined}
      >
        {error ?? note}
      </p>
    </>
  );
}
