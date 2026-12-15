"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { ArrowUpRight, FileText, Wine } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { cappellaMenus, menuOrder, type MenuKey } from "@/data/cappella-menus";
import { menuPdf, menus } from "@/data/menus";
import { site } from "@/data/site";
import type { Dictionary, Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** 3. Full menus in accessible tabs (arrow keys move between tabs). */
export function CappellaMenus({
  lang,
  t,
  labels,
}: {
  lang: Locale;
  t: Dictionary["cappellaPage"]["menus"];
  labels: Dictionary["cappella"]["menus"];
}) {
  const id = useId();
  const [active, setActive] = useState<MenuKey>("dinner");
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const menu = cappellaMenus[active];
  const image = menus[active].image;
  const pdf = menuPdf(active)[lang];
  const winePortal: string = site.winePortal.url;

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = menuOrder.indexOf(active);
    const delta = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    const target = event.key === "Home" ? 0 : event.key === "End" ? menuOrder.length - 1 : null;
    if (!delta && target === null) return;
    event.preventDefault();
    const next = target ?? (index + delta + menuOrder.length) % menuOrder.length;
    setActive(menuOrder[next]);
    tabs.current[next]?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label={t.tablistLabel}
        onKeyDown={onKeyDown}
        className="scrollbar-none -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:justify-center md:px-0"
      >
        {menuOrder.map((key, i) => (
          <button
            key={key}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${key}`}
            aria-selected={active === key}
            aria-controls={`${id}-panel`}
            tabIndex={active === key ? 0 : -1}
            onClick={() => setActive(key)}
            className={cn("btn btn-sm shrink-0", active === key ? "btn-dark" : "btn-outline")}
          >
            {labels[key]}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${active}`}
        tabIndex={0}
        className="mt-12 grid gap-10 bg-white p-6 shadow-[0_30px_70px_-45px_rgb(31_31_31/0.4)] focus-visible:outline-2 focus-visible:outline-wine sm:p-10 lg:grid-cols-12 lg:gap-14"
      >
        <div key={active} className="animate-fade-up lg:col-span-8">
          <h3 className="display text-4xl sm:text-5xl">{labels[active]}</h3>
          {menu.intro ? <p className="lead mt-5 max-w-2xl">{menu.intro[lang]}</p> : null}

          <div className="mt-10 space-y-12">
            {menu.sections.map((section) => (
              <section key={section.title.en}>
                <h4 className="flex items-center gap-4 text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-wine">
                  {section.title[lang]}
                  <span aria-hidden className="h-px flex-1 bg-line" />
                </h4>
                <ul className="mt-6 grid gap-x-10 gap-y-6 md:grid-cols-2">
                  {section.items.map((dish) => (
                    <li key={dish.name}>
                      <div className="flex items-baseline gap-3">
                        <p className="font-serif text-xl leading-snug text-ink">{dish.name}</p>
                        {dish.price ? (
                          <>
                            <span aria-hidden className="mb-1 min-w-4 flex-1 border-b border-dotted border-line" />
                            <p className="shrink-0 font-sans text-base font-medium tabular-nums text-wine">${dish.price}</p>
                          </>
                        ) : null}
                      </div>
                      {dish.description ? (
                        <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink/80">{dish.description[lang]}</p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          {menu.footnote ? <p className="mt-10 text-sm italic text-muted">{menu.footnote[lang]}</p> : null}
          <p className="mt-6 text-xs text-muted">{t.prices}</p>
        </div>

        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Photo key={image.src} src={image.src} alt={image.alt[lang]} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
            </div>
            <div className="mt-6 flex flex-col gap-3">
              {active === "wine" ? (
                <a
                  href={winePortal || pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <Wine aria-hidden className="size-4" />
                  {t.winePortal}
                </a>
              ) : null}
              <a href={pdf} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                <FileText aria-hidden className="size-4" />
                {t.pdf}
                <ArrowUpRight aria-hidden className="size-4" />
              </a>
              <a href="#reserve" className={cn("btn", active === "wine" ? "btn-outline" : "btn-primary")}>
                {t.reserve}
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
