import { Mail, MessageCircle, Phone } from "lucide-react";
import { ConciergeForm } from "@/components/sections/ConciergeForm";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";
import { whatsappUrl } from "@/lib/booking";
import type { Dictionary, Locale } from "@/lib/i18n";

export function Concierge({ lang, t }: { lang: Locale; t: Dictionary["concierge"] }) {
  const direct = [
    { Icon: MessageCircle, label: "WhatsApp", value: site.whatsapp.display, href: whatsappUrl(), external: true },
    { Icon: Phone, label: t.message.phone, value: site.phone.display, href: site.phone.href, external: false },
    { Icon: Mail, label: t.message.email, value: site.email, href: `mailto:${site.email}`, external: false },
  ];

  return (
    <section id="concierge" aria-labelledby="concierge-title" className="section bg-pearl">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading id="concierge-title" eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
          <Reveal delay={100} className="mt-10">
            <p className="text-[0.64rem] font-semibold uppercase tracking-[0.24em] text-muted">{t.direct}</p>
            <ul className="mt-5 space-y-4">
              {direct.map(({ Icon, label, value, href, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-4"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-wine/50 text-wine transition-colors group-hover:bg-wine group-hover:text-white">
                      <Icon aria-hidden className="size-4" />
                    </span>
                    <span>
                      <span className="block text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-muted">{label}</span>
                      <span className="block font-serif text-[1.05rem] [overflow-wrap:anywhere] sm:text-xl">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal delay={150} className="lg:col-span-7">
          <ConciergeForm lang={lang} t={t} />
        </Reveal>
      </div>
    </section>
  );
}
