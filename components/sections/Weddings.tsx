import { Photo } from "@/components/ui/Photo";
import { ArrowRight } from "lucide-react";
import { ConciergeLink } from "@/components/ui/ConciergeLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Testimonial } from "@/components/ui/Testimonial";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { media, weddingPhotos } from "@/data/media";
import type { Dictionary, Locale } from "@/lib/i18n";

/** Mosaic of real BellView weddings: 4 columns × 3 rows on desktop, 2 columns on mobile. */
const mosaic = [
  { item: media.weddings.balcony, className: "col-span-2 row-span-2", sizes: "(min-width: 1024px) 50vw, 100vw" },
  { item: media.weddings.couple, className: "row-span-2", sizes: "(min-width: 1024px) 25vw, 50vw" },
  { item: media.weddings.table, className: "", sizes: "(min-width: 1024px) 25vw, 50vw" },
  { item: media.weddings.ceremony, className: "", sizes: "(min-width: 1024px) 25vw, 50vw" },
  { item: media.weddings.banquet, className: "col-span-2", sizes: "(min-width: 1024px) 50vw, 100vw" },
  { item: media.weddings.dance, className: "", sizes: "(min-width: 1024px) 25vw, 50vw" },
  { item: media.weddings.kiss, className: "", sizes: "(min-width: 1024px) 25vw, 50vw" },
];

export function Weddings({
  lang,
  t,
  gallery,
}: {
  lang: Locale;
  t: Dictionary["weddings"];
  gallery: Dictionary["gallery"];
}) {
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

        {/* Mosaic */}
        <div className="mt-14 grid grid-flow-dense auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[14rem] sm:gap-4 lg:grid-cols-4 lg:auto-rows-[16rem]">
          {mosaic.map(({ item, className, sizes }, i) => (
            <Reveal key={item.src} delay={Math.min(i, 4) * 80} className={`relative overflow-hidden ${className}`}>
              <Photo
                src={item.src}
                alt={item.alt[lang]}
                fill
                sizes={sizes}
                className="object-cover transition-transform duration-[1.2s] ease-(--ease-luxe) hover:scale-105"
              />
            </Reveal>
          ))}
        </div>

        {/* More real weddings: first 8, then "see all"; each opens in the lightbox */}
        <div className="mt-3 sm:mt-4">
          <GalleryGrid lang={lang} t={gallery} source={weddingPhotos} showFilters={false} initialCount={8} />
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
