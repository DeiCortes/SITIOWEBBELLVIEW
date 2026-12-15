import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Dictionary, Locale } from "@/lib/i18n";

export function Gallery({ lang, t }: { lang: Locale; t: Dictionary["gallery"] }) {
  return (
    <section id="gallery" aria-labelledby="gallery-title" className="section bg-ivory">
      <div className="container-x">
        <SectionHeading id="gallery-title" eyebrow={t.eyebrow} title={t.title} align="center" className="mb-10" />
        <GalleryGrid lang={lang} t={t} />
      </div>
    </section>
  );
}
