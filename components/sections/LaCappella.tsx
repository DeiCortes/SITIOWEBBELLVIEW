import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { ArrowRight, Clock, Music, Sparkles } from "lucide-react";
import { cappellaPath } from "@/data/navigation";
import { MenuLauncher } from "@/components/sections/MenuLauncher";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Testimonial } from "@/components/ui/Testimonial";
import { media } from "@/data/media";
import type { Dictionary, Locale } from "@/lib/i18n";

const highlightIcons = [Clock, Music, Sparkles];

export function LaCappella({ lang, t }: { lang: Locale; t: Dictionary["cappella"] }) {
  const photos = [
    { item: media.cappella.dish, className: "col-span-2 row-span-2 sm:col-span-2" },
    { item: media.cappella.terrace, className: "col-span-1" },
    { item: media.cappella.violin, className: "col-span-1" },
    { item: media.cappella.pasta, className: "col-span-1" },
    { item: media.cappella.wine, className: "col-span-1" },
  ];

  return (
    <section id="la-cappella" aria-labelledby="cappella-title" className="section bg-white">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading id="cappella-title" eyebrow={t.eyebrow} title={t.title} className="lg:col-span-7" />
          <Reveal className="lg:col-span-5" delay={100}>
            <p className="lead">{t.lead}</p>
            <Link href={cappellaPath(lang)} className="btn btn-primary mt-8">
              {t.explore}
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </Reveal>
        </div>

        {/* Highlights */}
        <Reveal className="mt-14 grid border-y border-line sm:grid-cols-3">
          {t.highlights.map((h, i) => {
            const Icon = highlightIcons[i] ?? Sparkles;
            return (
              <div
                key={h.value}
                className="flex items-center gap-5 py-6 sm:justify-center sm:py-8 [&:not(:first-child)]:border-t [&:not(:first-child)]:border-line sm:[&:not(:first-child)]:border-l sm:[&:not(:first-child)]:border-t-0"
              >
                <Icon aria-hidden className="size-6 shrink-0 text-wine" strokeWidth={1.4} />
                <div>
                  <p className="font-serif text-[1.7rem] leading-none">{h.value}</p>
                  <p className="mt-1.5 text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-muted">
                    {h.label}
                  </p>
                </div>
              </div>
            );
          })}
        </Reveal>

        {/* Menus */}
        <Reveal className="mt-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-8">
          <p className="shrink-0 text-[0.66rem] font-semibold uppercase tracking-[0.24em] text-muted">{t.menusLabel}</p>
          <MenuLauncher lang={lang} t={t} />
        </Reveal>

        {/* Photo mosaic */}
        <div className="mt-14 grid auto-rows-[9.5rem] grid-cols-2 gap-3 sm:auto-rows-[12rem] sm:grid-cols-4 sm:gap-4 lg:auto-rows-[15rem]">
          {photos.map(({ item, className }, i) => (
            <Reveal key={item.src} delay={i * 70} className={`relative overflow-hidden ${className}`}>
              <Photo
                src={item.src}
                alt={item.alt[lang]}
                fill
                sizes={i === 0 ? "(min-width: 640px) 50vw, 100vw" : "(min-width: 640px) 25vw, 50vw"}
                className="object-cover transition-transform duration-[1.2s] ease-(--ease-luxe) hover:scale-105"
              />
            </Reveal>
          ))}
        </div>

        {/* Policies + testimonial */}
        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <h3 className="display text-3xl sm:text-4xl">{t.policiesTitle}</h3>
            </Reveal>
            <dl className="mt-8 grid gap-px bg-line sm:grid-cols-2">
              {t.policies.map((p, i) => (
                <Reveal key={p.title} delay={i * 60} className="bg-white p-6 sm:p-7">
                  <dt className="flex items-baseline gap-3">
                    <span className="font-serif text-lg italic text-wine">0{i + 1}</span>
                    <span className="text-[0.7rem] font-semibold uppercase tracking-[0.2em]">{p.title}</span>
                  </dt>
                  <dd className="mt-3 text-sm leading-relaxed text-ink/85">{p.text}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
          <Reveal className="lg:col-span-5" delay={120}>
            <Testimonial {...t.testimonial} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
