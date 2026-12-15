import { Photo } from "@/components/ui/Photo";
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ConciergeLink } from "@/components/ui/ConciergeLink";
import { Emphasis } from "@/components/ui/Emphasis";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { media } from "@/data/media";
import { site } from "@/data/site";
import { whatsappUrl } from "@/lib/booking";
import type { Dictionary, Locale } from "@/lib/i18n";

export function FindUs({ lang, t }: { lang: Locale; t: Dictionary["findUs"] }) {
  const details = [
    { Icon: MapPin, label: t.address, value: site.address.line, href: site.maps.link, external: true },
    { Icon: Clock, label: t.hours, value: t.hoursValue },
    { Icon: Phone, label: t.phone, value: site.phone.display, href: site.phone.href },
    { Icon: MessageCircle, label: t.whatsapp, value: site.whatsapp.display, href: whatsappUrl(), external: true },
    { Icon: Mail, label: t.email, value: site.email, href: `mailto:${site.email}` },
  ];

  return (
    <>
      <section id="find-us" aria-labelledby="find-title" className="section bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading id="find-title" eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
            <Reveal delay={100}>
              <dl className="mt-10 divide-y divide-line border-y border-line">
                {details.map(({ Icon, label, value, href, external }) => (
                  <div key={label} className="flex items-start gap-4 py-4">
                    <Icon aria-hidden className="mt-1 size-4 shrink-0 text-wine" />
                    <div>
                      <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-muted">{label}</dt>
                      <dd className="mt-1 break-words text-[0.95rem]">
                        {href ? (
                          <a
                            href={href}
                            className="link-line pb-0.5"
                            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          >
                            {value}
                          </a>
                        ) : (
                          value
                        )}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
              <a
                href={site.maps.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline mt-8"
              >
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
              className="absolute inset-0 size-full border-0 [filter:sepia(0.35)_saturate(0.8)_contrast(0.95)]"
            />
          </Reveal>
        </div>
      </section>

      {/* Closing call to action */}
      <section aria-labelledby="cta-title" className="relative isolate overflow-hidden bg-wine-dark text-white">
        <Photo
          src={media.findUs.sunset.src}
          alt={media.findUs.sunset.alt[lang]}
          fill
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-black/75 via-black/35 to-black/10" />
        <div className="container-x flex flex-col items-center py-28 text-center lg:py-40">
          <Reveal>
            <h2 id="cta-title" className="display mx-auto text-white max-w-3xl text-5xl sm:text-6xl lg:text-7xl">
              <Emphasis text={t.ctaTitle} emClassName="text-white" />
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-white/80">{t.ctaText}</p>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <a href="#reserve" className="btn btn-primary">
                {t.ctaReserve}
              </a>
              <ConciergeLink category="stay" className="btn btn-outline-light">
                {t.ctaStay}
              </ConciergeLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
