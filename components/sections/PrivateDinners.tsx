import Image from "next/image";
import { ArrowRight, ChefHat } from "lucide-react";
import { ConciergeLink } from "@/components/ui/ConciergeLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { media } from "@/data/media";
import type { Dictionary, Locale } from "@/lib/i18n";

export function PrivateDinners({ lang, t }: { lang: Locale; t: Dictionary["privateDinner"] }) {
  return (
    <section id="private-dinners" aria-labelledby="private-title" className="relative overflow-hidden bg-charcoal text-ivory">
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[26rem] lg:min-h-full">
          <Image
            src={media.privateDinner.main.src}
            alt={media.privateDinner.main.alt[lang]}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div aria-hidden className="absolute inset-0 bg-linear-to-t from-charcoal/60 to-transparent lg:bg-linear-to-r lg:from-transparent lg:to-charcoal/40" />
          <div className="absolute bottom-6 left-6 hidden aspect-square w-40 overflow-hidden border-4 border-charcoal sm:block lg:bottom-10 lg:left-auto lg:right-10 lg:w-48">
            <Image
              src={media.privateDinner.detail.src}
              alt={media.privateDinner.detail.alt[lang]}
              fill
              sizes="12rem"
              className="object-cover"
            />
          </div>
        </div>

        <div className="section px-5 md:px-10 lg:px-16 xl:px-24">
          <SectionHeading id="private-title" eyebrow={t.eyebrow} title={t.title} lead={t.lead} tone="dark" />

          <Reveal delay={100}>
            <ul className="mt-10 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {t.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm leading-relaxed text-ivory/85">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rotate-45 bg-gold" />
                  {feature}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex items-center gap-4 border-t border-ivory/15 pt-8">
              <span className="grid size-12 place-items-center rounded-full border border-gold/50 text-gold">
                <ChefHat aria-hidden className="size-5" strokeWidth={1.4} />
              </span>
              <div>
                <p className="font-serif text-2xl italic">{t.chef}</p>
                <p className="text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-ivory/55">{t.chefRole}</p>
              </div>
            </div>

            <ConciergeLink category="privateDinner" className="btn btn-primary mt-10">
              {t.cta}
              <ArrowRight aria-hidden className="size-4" />
            </ConciergeLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
