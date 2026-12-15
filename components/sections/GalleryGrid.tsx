"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Photo } from "@/components/ui/Photo";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { gallery, type GalleryCategory, type GalleryItem } from "@/data/media";
import { fmt, type Dictionary, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type Filter = "all" | GalleryCategory;
const filters: Filter[] = ["all", "hotel", "suites", "cappella", "weddings", "privateDinners"];

const shapeClass = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
} as const;

/**
 * Masonry gallery with lightbox. `source` defaults to the home gallery; `showFilters` hides the category
 * buttons; `initialCount` shows only the first photos until "show all" (the lightbox still browses all).
 */
export function GalleryGrid({
  lang,
  t,
  source = gallery,
  showFilters = true,
  initialCount,
}: {
  lang: Locale;
  t: Dictionary["gallery"];
  source?: GalleryItem[];
  showFilters?: boolean;
  initialCount?: number;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const [expanded, setExpanded] = useState(false);
  const [current, setCurrent] = useState<number | null>(null);

  const items = useMemo(
    () => (filter === "all" ? source : source.filter((item) => item.category === filter)),
    [filter, source],
  );

  const close = useCallback(() => setCurrent(null), []);
  const go = useCallback(
    (delta: number) => setCurrent((i) => (i === null ? i : (i + delta + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    if (current === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, go]);

  const active = current === null ? null : items[current];
  const collapsed = initialCount !== undefined && !expanded && items.length > initialCount;
  const visible = collapsed ? items.slice(0, initialCount) : items;

  return (
    <>
      <div
        role="group"
        aria-label={t.eyebrow}
        hidden={!showFilters}
        className="scrollbar-none -mx-5 mb-10 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:justify-center md:px-0"
      >
        {filters.map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={filter === key}
            onClick={() => setFilter(key)}
            className={cn(
              "btn btn-sm shrink-0",
              filter === key ? "btn-dark" : "btn-outline",
            )}
          >
            {t.filters[key]}
          </button>
        ))}
      </div>

      <ul key={filter} className="columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4">
        {visible.map((item, i) => (
          <li
            key={item.src}
            className="mb-3 break-inside-avoid animate-fade-up sm:mb-4"
            style={{ animationDelay: `${Math.min(i, 10) * 40}ms` }}
          >
            <button
              type="button"
              onClick={() => setCurrent(i)}
              aria-label={fmt(t.open, { alt: item.alt[lang] })}
              className={cn("group relative block w-full overflow-hidden", shapeClass[item.shape])}
            >
              <Photo
                src={item.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                className="object-cover transition-transform duration-[1.2s] ease-(--ease-luxe) group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/25" />
              <span className="absolute bottom-3 left-3 translate-y-2 text-left text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                {t.filters[item.category]}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {collapsed ? (
        <div className="mt-8 flex justify-center">
          <button type="button" onClick={() => setExpanded(true)} className="btn btn-outline">
            {fmt(t.showAll, { n: items.length })}
          </button>
        </div>
      ) : null}

      <Modal open={active !== null} onClose={close} labelledBy="lightbox-caption" className="h-svh w-screen">
        {active && current !== null ? (
          <div className="relative flex h-full w-full flex-col text-white">
            <div className="flex items-center justify-between px-4 py-3 sm:px-6">
              <p className="text-xs tabular-nums tracking-[0.2em] text-white/70">
                {fmt(t.counter, { current: current + 1, total: items.length })}
              </p>
              <button
                type="button"
                onClick={close}
                aria-label={t.close}
                className="grid size-11 place-items-center hover:text-white"
              >
                <X className="size-6" />
              </button>
            </div>
            <div className="relative flex-1" onClick={close}>
              <Photo
                key={active.src}
                src={active.src}
                alt={active.alt[lang]}
                fill
                sizes="100vw"
                className="animate-fade-up object-contain p-2 sm:p-10"
              />
            </div>
            <p id="lightbox-caption" className="px-6 py-4 text-center font-serif text-xl italic">
              {active.alt[lang]}
            </p>
            {items.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label={t.prev}
                  className="absolute left-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-black/40 hover:bg-wine sm:left-6"
                >
                  <ChevronLeft className="size-6" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label={t.next}
                  className="absolute right-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-black/40 hover:bg-wine sm:right-6"
                >
                  <ChevronRight className="size-6" />
                </button>
              </>
            ) : null}
          </div>
        ) : null}
      </Modal>
    </>
  );
}
