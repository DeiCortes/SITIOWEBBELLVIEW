import Image from "next/image";
import { ChevronDown, KeyRound } from "lucide-react";
import { Emphasis } from "@/components/ui/Emphasis";
import { ReservationWidget } from "@/components/sections/ReservationWidget";
import { media } from "@/data/media";
import type { Dictionary, Locale } from "@/lib/i18n";

export function Hero({ lang, t }: { lang: Locale; t: Dictionary }) {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-charcoal text-ivory">
      <Image
        src={media.hero.src}
        alt={media.hero.alt[lang]}
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="-z-20 animate-slow-zoom object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-b from-charcoal/75 via-charcoal/35 to-charcoal/95"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-charcoal/70 via-transparent to-transparent" />

      <div className="container-x grid min-h-svh items-end gap-10 pb-10 pt-36 lg:grid-cols-12 lg:gap-12 lg:pb-16 lg:pt-44">
        <div className="animate-fade-up lg:col-span-7">
          <p className="inline-flex items-center gap-2.5 border border-gold/50 bg-charcoal/30 px-4 py-2 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-gold-light backdrop-blur-sm">
            <KeyRound aria-hidden className="size-3.5" />
            {t.hero.badge}
          </p>
          <p className="mt-8 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-ivory/75">
            {t.hero.eyebrow}
          </p>
          <h1 id="hero-title" className="display mt-5 text-[3.2rem] sm:text-7xl lg:text-[5.6rem]">
            <Emphasis text={t.hero.title} emClassName="text-gold-light" />
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg">{t.hero.subtitle}</p>
          <a
            href="#authority"
            className="mt-10 hidden items-center gap-2 text-[0.66rem] font-semibold uppercase tracking-[0.24em] text-ivory/70 hover:text-gold-light lg:inline-flex"
          >
            <ChevronDown aria-hidden className="size-4 animate-bounce" />
            {t.hero.scroll}
          </a>
        </div>

        <div id="reserve" className="animate-fade-up [animation-delay:200ms] lg:col-span-5">
          <ReservationWidget lang={lang} t={t.booking} />
        </div>
      </div>
    </section>
  );
}

export function AuthorityStrip({ t }: { t: Dictionary["authority"] }) {
  return (
    <section id="authority" aria-label={t.label} className="border-b border-sand bg-cream">
      <div className="container-x flex flex-col items-center gap-4 py-7 text-center md:flex-row md:justify-center md:gap-8">
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-muted">{t.label}</p>
        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {t.items.map((item, i) => (
            <li key={item} className="flex items-center gap-6">
              {i > 0 ? <span aria-hidden className="size-1.5 rotate-45 bg-gold" /> : null}
              <span className="font-serif text-xl italic text-charcoal sm:text-2xl">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
