import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { media } from "@/data/media";
import type { Dictionary, Locale } from "@/lib/i18n";

export function Welcome({ lang, t }: { lang: Locale; t: Dictionary["welcome"] }) {
  return (
    <section id="welcome" aria-labelledby="welcome-title" className="section bg-white">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
        {/* Image collage */}
        <Reveal className="relative lg:col-span-6">
          <div className="relative aspect-[4/5] w-[85%] overflow-hidden">
            <Photo
              src={media.welcome.main.src}
              alt={media.welcome.main.alt[lang]}
              fill
              sizes="(min-width: 1024px) 42vw, 85vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-8 right-0 aspect-square w-[45%] overflow-hidden border-[6px] border-white">
            <Photo
              src={media.welcome.detail.src}
              alt={media.welcome.detail.alt[lang]}
              fill
              sizes="(min-width: 1024px) 22vw, 45vw"
              className="object-cover"
            />
          </div>
          <div aria-hidden className="azulejo absolute -left-4 -top-4 -z-10 size-40 opacity-60" />
        </Reveal>

        <div className="lg:col-span-6">
          <SectionHeading id="welcome-title" eyebrow={t.eyebrow} title={t.title} />
          <Reveal delay={100} className="mt-7 space-y-5">
            {t.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="lead">
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal delay={180}>
            <dl className="mt-12 grid grid-cols-3 border-t border-line pt-8">
              {t.stats.map((stat, i) => (
                <div key={stat.label} className={i > 0 ? "border-l border-line pl-4 sm:pl-6" : "pr-4"}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block font-serif text-5xl leading-none text-wine sm:text-6xl">{stat.value}</span>
                    <span aria-hidden className="mt-3 block text-[0.62rem] font-semibold uppercase leading-relaxed tracking-[0.18em] text-muted">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
