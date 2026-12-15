import { SectionHeading } from "@/components/ui/SectionHeading";
import { SuitesCarousel } from "@/components/sections/SuitesCarousel";
import type { Dictionary, Locale } from "@/lib/i18n";

export function Suites({ lang, t }: { lang: Locale; t: Dictionary["suites"] }) {
  return (
    <section id="suites" aria-labelledby="suites-title" className="section overflow-hidden bg-cream">
      <div className="container-x">
        <SectionHeading id="suites-title" eyebrow={t.eyebrow} title={t.title} lead={t.lead} className="mb-12" />
      </div>
      <SuitesCarousel lang={lang} t={t} />
    </section>
  );
}
