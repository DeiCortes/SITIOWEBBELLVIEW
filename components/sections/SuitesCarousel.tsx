"use client";

import { useRef, useState } from "react";
import { Photo } from "@/components/ui/Photo";
import { ArrowLeft, ArrowRight, BedDouble, Building2, Church, Waves } from "lucide-react";
import { ConciergeLink } from "@/components/ui/ConciergeLink";
import { suites, type SuiteView } from "@/data/suites";
import { fmt, type Dictionary, type Locale } from "@/lib/i18n";

const viewIcons: Record<SuiteView, typeof Church> = { parroquia: Church, bay: Waves, city: Building2 };

/** Scroll-snap carousel: native swipe on touch, arrow buttons on desktop. */
export function SuitesCarousel({ lang, t }: { lang: Locale; t: Dictionary["suites"] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  const step = () => {
    const track = trackRef.current;
    const card = track?.querySelector("li");
    if (!track || !card) return 0;
    return card.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || "0");
  };

  const scrollByCards = (direction: 1 | -1) => {
    trackRef.current?.scrollBy({ left: direction * step(), behavior: "smooth" });
  };

  const onScroll = () => {
    const track = trackRef.current;
    const width = step();
    if (!track || !width) return;
    setIndex(Math.min(suites.length - 1, Math.round(track.scrollLeft / width)));
  };

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div>
      <div className="container-x mb-8 flex items-center justify-between">
        <p className="font-serif text-xl tabular-nums" aria-live="polite">
          <span className="text-wine">{pad(index + 1)}</span>
          <span className="text-muted"> / {pad(suites.length)}</span>
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scrollByCards(-1)}
            disabled={index === 0}
            aria-label={t.prev}
            className="grid size-12 place-items-center rounded-full border border-wine/30 text-wine transition-colors hover:border-wine hover:bg-wine hover:text-white disabled:pointer-events-none disabled:opacity-30"
          >
            <ArrowLeft className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCards(1)}
            disabled={index === suites.length - 1}
            aria-label={t.next}
            className="grid size-12 place-items-center rounded-full border border-wine/30 text-wine transition-colors hover:border-wine hover:bg-wine hover:text-white disabled:pointer-events-none disabled:opacity-30"
          >
            <ArrowRight className="size-4" />
          </button>
        </div>
      </div>

      <ul
        ref={trackRef}
        onScroll={onScroll}
        className="carousel-track scrollbar-none flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4 md:gap-7"
      >
        {suites.map((suite, i) => {
          const copy = t.items[suite.id];
          const ViewIcon = viewIcons[suite.view];
          return (
            <li key={suite.id} className="group w-[84%] shrink-0 snap-start sm:w-[58%] lg:w-[38%] xl:w-[31%]">
              <article>
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Photo
                    src={suite.image.src}
                    alt={suite.image.alt[lang]}
                    fill
                    sizes="(min-width: 1280px) 30vw, (min-width: 1024px) 38vw, (min-width: 640px) 58vw, 84vw"
                    className="object-cover transition-transform duration-[1.2s] ease-(--ease-luxe) group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 bg-white/90 px-3 py-1.5 font-serif text-lg italic text-wine">
                    {pad(i + 1)}
                  </span>
                </div>
                <div className="pt-6">
                  <div className="flex flex-wrap gap-x-5 gap-y-2 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-muted">
                    <span className="flex items-center gap-1.5">
                      <ViewIcon aria-hidden className="size-3.5 text-wine" />
                      {t.views[suite.view]}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <BedDouble aria-hidden className="size-3.5 text-wine" />
                      {t.king}
                    </span>
                  </div>
                  <h3 className="display mt-3 text-3xl">{copy.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/85">{copy.text}</p>
                  <ConciergeLink
                    category="stay"
                    notes={fmt(t.enquireNote, { name: copy.name })}
                    className="link-line mt-4 inline-flex items-center gap-2 pb-1 text-wine text-[0.66rem] font-semibold uppercase tracking-[0.2em]"
                  >
                    {t.enquire}
                    <ArrowRight aria-hidden className="size-3.5" />
                  </ConciergeLink>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
