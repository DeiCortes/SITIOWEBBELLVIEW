import { BellRing, Footprints } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/lib/i18n";

const icons = [Footprints, BellRing];

export function GoodToKnow({ t }: { t: Dictionary["goodToKnow"] }) {
  return (
    <section id="good-to-know" aria-labelledby="good-title" className="section bg-ivory">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <SectionHeading id="good-title" eyebrow={t.eyebrow} title={t.title} className="lg:col-span-4" />
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
          {t.items.map((item, i) => {
            const Icon = icons[i] ?? BellRing;
            return (
              <Reveal key={item.title} delay={i * 90} className="relative overflow-hidden border border-sand bg-cream/60 p-8">
                <div aria-hidden className="azulejo absolute -right-6 -top-6 size-28 opacity-40" />
                <span className="relative grid size-12 place-items-center rounded-full bg-ivory text-terracotta">
                  <Icon aria-hidden className="size-5" strokeWidth={1.5} />
                </span>
                <h3 className="relative mt-6 font-serif text-3xl">{item.title}</h3>
                <p className="relative mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
