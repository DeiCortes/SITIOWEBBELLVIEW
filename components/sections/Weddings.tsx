import { Photo } from "@/components/ui/Photo";
import { ArrowRight } from "lucide-react";
import { ConciergeLink } from "@/components/ui/ConciergeLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Testimonial } from "@/components/ui/Testimonial";
import { media } from "@/data/media";
import type { Dictionary, Locale } from "@/lib/i18n";

export function Weddings({ lang, t }: { lang: Locale; t: Dictionary["weddings"] }) {
  const w = media.weddings;
  return (
    <section id="weddings" aria-labelledby="weddings-title" className="section bg-pearl">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading id="weddings-title" eyebrow={t.eyebrow} title={t.title} lead={t.lead} className="lg:col-span-7" />
          <Reveal delay={100} className="lg:col-span-5">
            <dl className="grid grid-cols-3 gap-4">
              {t.stats.map((stat) => (
                <div key={stat.label} className="border-t border-wine pt-4">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block font-serif text-5xl leading-none text-wine">{stat.value}</span>
                    <span aria-hidden className="mt-2 block text-[0.62rem] font-semibold uppercase leading-relaxed tracking-[0.18em] text-muted">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Gallery */}
        <div className="mt-14 grid auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[14rem] sm:gap-4 lg:grid-cols-4 lg:auto-rows-[16rem]">
          {[
            { item: w.main, className: "col-span-2 row-span-2" },
            { item: w.couple, className: "row-span-2" },
            { item: w.details, className: "" },
            { item: w.reception, className: "" },
          ].map(({ item, className }, i) => (
            <Reveal key={item.src} delay={i * 80} className={`relative overflow-hidden ${className}`}>
              <Photo
                src={item.src}
                alt={item.alt[lang]}
                fill
                sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                className="object-cover"
              />
            </Reveal>
          ))}
        </div>

        {/* Numbered features + testimonial */}
        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <ol className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-7">
            {t.features.map((f, i) => (
              <li key={f.n}>
                <Reveal delay={i * 70} className="border-t border-wine/20 pt-6">
                  <p className="font-serif text-4xl italic text-wine">{f.n}</p>
                  <h3 className="mt-3 text-[0.72rem] font-semibold uppercase tracking-[0.22em]">{f.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/85">{f.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
          <Reveal delay={120} className="flex flex-col gap-6 lg:col-span-5">
            <Testimonial {...t.testimonial} tone="light" className="flex-1" />
            <ConciergeLink category="wedding" className="btn btn-dark w-full">
              {t.cta}
              <ArrowRight aria-hidden className="size-4" />
            </ConciergeLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
