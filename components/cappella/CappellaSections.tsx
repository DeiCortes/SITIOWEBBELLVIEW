import Image from "next/image";
import {
  ArrowUpRight,
  Check,
  ChefHat,
  Clock,
  Eye,
  Mail,
  MapPin,
  MessageCircle,
  Music,
  Phone,
  UtensilsCrossed,
  Wine,
} from "lucide-react";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { ReservationWidget } from "@/components/sections/ReservationWidget";
import { Emphasis } from "@/components/ui/Emphasis";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Testimonial } from "@/components/ui/Testimonial";
import { cappellaGallery, cappellaHero, media } from "@/data/media";
import { site } from "@/data/site";
import { whatsappUrl } from "@/lib/booking";
import type { Dictionary, Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type PageT = Dictionary["cappellaPage"];

const awards = [
  { key: "michelin", src: "/logos/awards/michelin-2025.png", width: 300, height: 300, invert: false },
  { key: "opentable", src: "/logos/awards/opentable-diners-choice-2025.png", width: 300, height: 300, invert: false },
  { key: "tripadvisor", src: "/logos/awards/tripadvisor-travellers-choice.png", width: 200, height: 220, invert: true },
] as const;

/** 1. Editorial hero + OpenTable reservation band. */
export function CappellaHero({ lang, t, booking }: { lang: Locale; t: PageT; booking: Dictionary["booking"] }) {
  return (
    <>
      <section id="top" aria-labelledby="lc-hero-title" className="relative isolate overflow-hidden bg-wine-dark text-white">
        <Photo
          src={cappellaHero.src}
          alt={cappellaHero.alt[lang]}
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-3/4 bg-linear-to-t from-black/75 via-black/30 to-transparent" />
        <div aria-hidden className="absolute inset-y-0 left-0 -z-10 w-3/4 bg-linear-to-r from-black/45 to-transparent" />

        <div className="container-x flex min-h-[calc(100svh-7.5rem)] flex-col justify-end gap-12 pb-12 pt-28 lg:flex-row lg:items-end lg:justify-between lg:pb-16">
          <div className="max-w-3xl animate-fade-up">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-white/90 [text-shadow:0_1px_12px_rgb(0_0_0/0.5)]">
              {t.hero.eyebrow}
            </p>
            <h1
              id="lc-hero-title"
              className="display mt-4 text-[2.9rem] text-white [text-shadow:0_2px_24px_rgb(0_0_0/0.35)] sm:text-6xl lg:text-[4.8rem]"
            >
              <Emphasis text={t.hero.title} emClassName="text-white" />
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/95 [text-shadow:0_1px_14px_rgb(0_0_0/0.55)] sm:text-lg">
              {t.hero.lead}
            </p>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[0.66rem] font-semibold uppercase tracking-[0.2em]">
              {t.hero.facts.map((fact) => (
                <li key={fact} className="flex items-center gap-2.5">
                  <span aria-hidden className="size-1.5 rotate-45 bg-white/80" />
                  {fact}
                </li>
              ))}
            </ul>
          </div>

          <div className="animate-fade-up [animation-delay:200ms]">
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.26em] text-white/75">{t.hero.awardsLabel}</p>
            <ul className="mt-4 flex items-center gap-4 sm:gap-5">
              {awards.map((award) => (
                <li key={award.key}>
                  <Image
                    src={award.src}
                    width={award.width}
                    height={award.height}
                    alt={t.hero.awards[award.key]}
                    title={t.hero.awards[award.key]}
                    unoptimized
                    className={cn("h-20 w-auto drop-shadow-lg sm:h-24", award.invert && "brightness-0 invert")}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="reserve" aria-label={t.reserve.title} className="relative overflow-hidden bg-wine text-white">
        <div aria-hidden className="azulejo-light absolute inset-0 opacity-[0.06]" />
        <div className="container-x relative py-10 lg:py-12">
          <ReservationWidget lang={lang} t={booking} dineOnly={t.reserve} />
        </div>
      </section>
    </>
  );
}

/** 2. The gastronomic experience. */
export function CappellaExperience({ lang, t }: { lang: Locale; t: PageT["experience"] }) {
  const icons = [UtensilsCrossed, Music, Wine, Eye];
  return (
    <section id="experience" aria-labelledby="lc-exp-title" className="section bg-white">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-20">
        <div className="lg:col-span-6">
          <SectionHeading id="lc-exp-title" eyebrow={t.eyebrow} title={t.title} />
          <Reveal delay={100}>
            {t.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="lead mt-6">
                {p}
              </p>
            ))}
            <div className="mt-10 flex items-center gap-4 border-t border-line pt-8">
              <span className="grid size-12 place-items-center rounded-full bg-blush text-wine">
                <ChefHat aria-hidden className="size-5" strokeWidth={1.5} />
              </span>
              <div>
                <p className="font-serif text-2xl italic text-wine">{t.chefName}</p>
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-muted">{t.chefRole}</p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-6">
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <Reveal className="relative col-span-2 aspect-[16/10] overflow-hidden">
              <Photo src={media.cappella.violin.src} alt={media.cappella.violin.alt[lang]} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </Reveal>
            <Reveal delay={80} className="relative aspect-[4/5] overflow-hidden">
              <Photo src={media.menus.dinner.src} alt={media.menus.dinner.alt[lang]} fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
            </Reveal>
            <Reveal delay={160} className="relative aspect-[4/5] overflow-hidden">
              <Photo src={media.cappella.terrace.src} alt={media.cappella.terrace.alt[lang]} fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
            </Reveal>
          </div>
        </div>
      </div>

      <div className="container-x mt-16">
        <Reveal className="grid border-y border-line sm:grid-cols-2 lg:grid-cols-4">
          {t.pillars.map((pillar, i) => {
            const Icon = icons[i] ?? UtensilsCrossed;
            return (
              <div
                key={pillar.title}
                className="flex gap-4 py-7 sm:px-6 [&:not(:first-child)]:border-t [&:not(:first-child)]:border-line sm:[&:nth-child(2)]:border-t-0 sm:[&:nth-child(even)]:border-l lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:border-t-0"
              >
                <Icon aria-hidden className="mt-1 size-5 shrink-0 text-wine" strokeWidth={1.4} />
                <div>
                  <h3 className="font-serif text-xl text-wine">{pillar.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink/80">{pillar.text}</p>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

/** 4. Private dinners and intimate celebrations, straight to the Concierge WhatsApp. */
export function CappellaPrivateDinner({ lang, t }: { lang: Locale; t: PageT["privateDinner"] }) {
  return (
    <section id="private-dinner" aria-labelledby="lc-pd-title" className="relative overflow-hidden bg-white">
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[26rem] lg:min-h-[44rem]">
          <Photo src={media.privateDinner.main.src} alt={media.privateDinner.main.alt[lang]} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="flex items-center bg-pearl">
          <div className="px-5 py-16 sm:px-10 lg:px-16 lg:py-24 xl:px-20">
            <SectionHeading id="lc-pd-title" eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
            <Reveal delay={100}>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {t.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-wine" />
                    {b}
                  </li>
                ))}
              </ul>
              <a
                href={whatsappUrl(t.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary mt-10"
              >
                <MessageCircle aria-hidden className="size-4" />
                {t.cta}
              </a>
              <p className="mt-4 text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-muted">{t.contact}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/** 5. Policies and FAQ. */
export function CappellaPolicies({ t }: { t: PageT }) {
  return (
    <section id="policies" aria-labelledby="lc-pol-title" className="section bg-pearl">
      <div className="container-x">
        <SectionHeading id="lc-pol-title" eyebrow={t.policies.eyebrow} title={t.policies.title} />
        <dl className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {t.policies.items.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 60} className="bg-white p-6 sm:p-8">
              <dt className="flex items-baseline gap-3">
                <span className="font-serif text-lg italic text-wine">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[0.7rem] font-semibold uppercase tracking-[0.2em]">{p.title}</span>
              </dt>
              <dd className="mt-3 text-sm leading-relaxed text-ink/85">{p.text}</dd>
            </Reveal>
          ))}
        </dl>

        <div className="mt-20 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h3 className="display text-3xl sm:text-4xl">{t.faq.title}</h3>
          </Reveal>
          <Reveal delay={100} className="divide-y divide-line border-y border-line lg:col-span-8">
            {t.faq.items.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-serif text-xl text-wine [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span aria-hidden className="mt-1 text-2xl leading-none transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/85">{item.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** 6a. Gallery of dishes, cocktails, terrace and live violin. */
export function CappellaGallery({ lang, t, galleryT }: { lang: Locale; t: PageT["gallery"]; galleryT: Dictionary["gallery"] }) {
  return (
    <section id="gallery" aria-labelledby="lc-gal-title" className="section bg-white">
      <div className="container-x">
        <SectionHeading id="lc-gal-title" eyebrow={t.eyebrow} title={t.title} align="center" className="mb-12" />
        <GalleryGrid lang={lang} t={galleryT} source={cappellaGallery} showFilters={false} />
      </div>
    </section>
  );
}

/** 6b. Real guest review + recognitions. */
export function CappellaReviews({ t }: { t: PageT }) {
  const r = t.reviews;
  return (
    <section id="reviews" aria-labelledby="lc-rev-title" className="section bg-pearl">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <SectionHeading id="lc-rev-title" eyebrow={r.eyebrow} title={r.title} />
          <Reveal delay={100} className="mt-10">
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.26em] text-muted">{t.hero.awardsLabel}</p>
            <ul className="mt-4 flex items-center gap-5">
              {awards.map((award) => (
                <li key={award.key}>
                  <Image
                    src={award.src}
                    width={award.width}
                    height={award.height}
                    alt={t.hero.awards[award.key]}
                    title={t.hero.awards[award.key]}
                    unoptimized
                    className="h-20 w-auto"
                  />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal delay={150} className="lg:col-span-7">
          <p className="mb-4 font-serif text-2xl text-wine">&ldquo;{r.headline}&rdquo;</p>
          <Testimonial quote={r.quote} author={r.author} source={r.source} />
        </Reveal>
      </div>
    </section>
  );
}

/** 6c. Map and direct contact. */
export function CappellaLocation({ t, hours }: { t: PageT["location"]; hours: string }) {
  const details = [
    { Icon: MapPin, label: site.address.line, href: site.maps.link, external: true },
    { Icon: Clock, label: hours },
    { Icon: Phone, label: `${t.call} · ${site.phone.display}`, href: site.phone.href },
    { Icon: MessageCircle, label: `${t.whatsapp} · ${site.whatsapp.display}`, href: whatsappUrl(), external: true },
    { Icon: Mail, label: site.email, href: `mailto:${site.email}` },
  ];
  return (
    <section id="find-us" aria-labelledby="lc-loc-title" className="section bg-white">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading id="lc-loc-title" eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
          <Reveal delay={100}>
            <ul className="mt-10 divide-y divide-line border-y border-line">
              {details.map(({ Icon, label, href, external }) => (
                <li key={label} className="flex items-center gap-4 py-4 text-[0.95rem]">
                  <Icon aria-hidden className="size-4 shrink-0 text-wine" />
                  {href ? (
                    <a
                      href={href}
                      className="link-line break-words pb-0.5 [overflow-wrap:anywhere]"
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {label}
                    </a>
                  ) : (
                    <span>{label}</span>
                  )}
                </li>
              ))}
            </ul>
            <a href={site.maps.link} target="_blank" rel="noopener noreferrer" className="btn btn-outline mt-8">
              {t.directions}
              <ArrowUpRight aria-hidden className="size-4" />
            </a>
          </Reveal>
        </div>
        <Reveal delay={150} className="relative min-h-[22rem] overflow-hidden bg-pearl lg:col-span-7">
          <iframe
            title={t.mapTitle}
            src={site.maps.embed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full border-0"
          />
        </Reveal>
      </div>
    </section>
  );
}
