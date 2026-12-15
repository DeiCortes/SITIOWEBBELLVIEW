import { SectionHeading } from "@/components/ui/SectionHeading";
import { SuitesCarousel } from "@/components/sections/SuitesCarousel";
import { suiteCategories, totalRooms } from "@/data/suites";
import { fmt, type Dictionary, type Locale } from "@/lib/i18n";

export function Suites({ lang, t }: { lang: Locale; t: Dictionary["suites"] }) {
  return (
    <section id="suites" aria-labelledby="suites-title" className="section overflow-hidden bg-pearl">
      <div className="container-x">
        <SectionHeading id="suites-title" eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
        {/* 7 rooms · 4 categories, with the breakdown */}
        <p className="mb-12 mt-6 text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-muted">
          <span className="text-wine">{fmt(t.summary, { rooms: totalRooms, categories: suiteCategories.length })}</span>
          <span aria-hidden> · </span>
          {suiteCategories.map((c) => `${t.items[c.id].name} ${c.units}`).join(" · ")}
        </p>
      </div>
      <SuitesCarousel lang={lang} t={t} />
    </section>
  );
}
