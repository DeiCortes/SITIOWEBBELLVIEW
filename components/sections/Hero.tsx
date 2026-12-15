import Image from "next/image";
import { Emphasis } from "@/components/ui/Emphasis";
import { HeroVideo } from "@/components/sections/HeroVideo";
import { ReservationWidget } from "@/components/sections/ReservationWidget";
import { media } from "@/data/media";
import type { Dictionary, Locale } from "@/lib/i18n";

export function Hero({ t }: { t: Dictionary }) {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-wine-dark text-white"
    >
      <HeroVideo src={media.hero.video} poster={media.hero.poster.src} />
      {/* Subtle readability gradients: bottom and left only, the aerial view stays clear */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-linear-to-t from-black/60 via-black/20 to-transparent" />
      <div aria-hidden className="absolute inset-y-0 left-0 -z-10 w-2/3 bg-linear-to-r from-black/35 to-transparent" />

      <div className="container-x flex min-h-[calc(100svh-7.5rem)] flex-col justify-end pb-12 pt-24 lg:pb-16">
        <div className="max-w-3xl animate-fade-up">
          <p className="inline-flex items-center gap-3 bg-wine py-2 pl-3 pr-4 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-white shadow-lg">
            {/* Official MICHELIN Guide Key emblem (from the hotel's MICHELIN 2025 badge). */}
            <Image src="/logos/michelin-key.png" alt="" width={75} height={83} unoptimized className="h-5 w-auto" />
            {t.hero.badge}
          </p>
          <p className="mt-7 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-white/90 [text-shadow:0_1px_12px_rgb(0_0_0/0.5)]">
            {t.hero.eyebrow}
          </p>
          <h1
            id="hero-title"
            className="display mt-4 text-[3.1rem] text-white [text-shadow:0_2px_24px_rgb(0_0_0/0.35)] sm:text-7xl lg:text-[5.4rem]"
          >
            <Emphasis text={t.hero.title} emClassName="text-white" />
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/95 [text-shadow:0_1px_14px_rgb(0_0_0/0.55)] sm:text-lg">
            {t.hero.subtitle}
          </p>
          {/* Hotel first: the primary action opens the stay search (default tab of #reserve). */}
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#reserve" className="btn btn-light">
              {t.hero.ctaStay}
            </a>
            <a href="#suites" className="btn btn-outline-light">
              {t.hero.ctaSuites}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Solid wine brand band right below the hero: reservations widget + recognitions. */
export function BrandBand({ lang, t }: { lang: Locale; t: Dictionary }) {
  return (
    <section id="reserve" aria-label={t.booking.label} className="relative overflow-hidden bg-wine text-white">
      <div aria-hidden className="azulejo-light absolute inset-0 opacity-[0.06]" />
      <div className="container-x relative py-10 lg:py-12">
        <ReservationWidget lang={lang} t={t.booking} />
        <div id="authority" className="mt-8 flex flex-col items-center gap-3 text-center md:flex-row md:justify-center md:gap-8">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-white/70">{t.authority.label}</p>
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {t.authority.items.map((item, i) => (
              <li key={item} className="flex items-center gap-6">
                {i > 0 ? <span aria-hidden className="size-1.5 rotate-45 bg-white/60" /> : null}
                <span className="font-serif text-xl italic sm:text-2xl">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
