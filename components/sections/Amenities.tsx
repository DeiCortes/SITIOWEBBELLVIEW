import { Photo } from "@/components/ui/Photo";
import { Compass, ConciergeBell, UtensilsCrossed, Waves } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { media } from "@/data/media";
import type { Dictionary, Locale } from "@/lib/i18n";

const items = [
  { key: "restaurant", Icon: UtensilsCrossed, href: "#la-cappella" },
  { key: "roomService", Icon: ConciergeBell, href: undefined },
  { key: "pool", Icon: Waves, href: undefined },
  { key: "concierge", Icon: Compass, href: "#concierge" },
] as const;

export function Amenities({ lang, t }: { lang: Locale; t: Dictionary["amenities"] }) {
  return (
    <section id="amenities" aria-labelledby="amenities-title" className="section bg-white">
      <div className="container-x">
        <SectionHeading id="amenities-title" eyebrow={t.eyebrow} title={t.title} align="center" className="mb-14" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ key, Icon, href }, i) => {
            const image = media.amenities[key];
            const copy = t.items[key];
            const body = (
              <>
                <Photo
                  src={image.src}
                  alt={image.alt[lang]}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1.2s] ease-(--ease-luxe) group-hover:scale-105"
                />
                <div aria-hidden className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <Icon aria-hidden className="size-6 text-white" strokeWidth={1.4} />
                  <h3 className="mt-4 font-serif text-3xl">{copy.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{copy.text}</p>
                </div>
              </>
            );
            return (
              <li key={key}>
                <Reveal delay={i * 80} className="group relative aspect-[3/4] overflow-hidden">
                  {href ? (
                    <a href={href} className="absolute inset-0">
                      {body}
                    </a>
                  ) : (
                    body
                  )}
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
