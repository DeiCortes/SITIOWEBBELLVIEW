import { ArrowUp } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { site } from "@/data/site";
import { whatsappUrl } from "@/lib/booking";
import type { Dictionary } from "@/lib/i18n";

export function Footer({ t, recognition }: { t: Dictionary["footer"]; recognition: string[] }) {
  const stay = [
    { href: "#suites", label: t.stayLinks.suites },
    { href: "#amenities", label: t.stayLinks.amenities },
    { href: "#weddings", label: t.stayLinks.weddings },
    { href: "#good-to-know", label: t.stayLinks.goodToKnow },
  ];
  const cappella = [
    { href: "#reserve", label: t.cappellaLinks.reserve },
    { href: "#private-dinners", label: t.cappellaLinks.privateDinners },
    { href: "#gifts", label: t.cappellaLinks.gifts },
    { href: "#gallery", label: t.cappellaLinks.gallery },
  ];

  return (
    <footer className="bg-wine-dark text-white/80">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-3">
          <Logo variant="light" className="h-16" />
          <p className="mt-6 max-w-xs text-sm leading-relaxed">{t.tagline}</p>
        </div>

        <FooterColumn title={t.columns.stay} links={stay} className="lg:col-span-2 lg:col-start-5" />
        <FooterColumn title={t.columns.cappella} links={cappella} className="lg:col-span-2" />

        <div className="lg:col-span-4">
          <h2 className="text-[0.64rem] font-semibold uppercase tracking-[0.26em] text-white">{t.columns.contact}</h2>
          <address className="mt-5 space-y-2 text-sm not-italic leading-relaxed">
            <p>
              <a href={site.maps.link} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {site.address.line}
              </a>
            </p>
            <p>
              <a href={site.phone.href} className="hover:text-white">
                {site.phone.display}
              </a>
            </p>
            <p>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                WhatsApp {site.whatsapp.display}
              </a>
            </p>
            <p>
              <a href={`mailto:${site.email}`} className="break-all hover:text-white">
                {site.email}
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="bg-wine">
        <div className="container-x flex flex-col gap-4 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.copyrightYear} {site.name}. {t.rights}
          </p>
          <p className="font-serif text-sm italic text-white/70">{recognition.join(" · ")}</p>
          <a href="#top" className="inline-flex items-center gap-2 uppercase tracking-[0.2em] hover:text-white">
            {t.backToTop}
            <ArrowUp aria-hidden className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
  className,
}: {
  title: string;
  links: Array<{ href: string; label: string }>;
  className?: string;
}) {
  return (
    <div className={className}>
      <h2 className="text-[0.64rem] font-semibold uppercase tracking-[0.26em] text-white">{title}</h2>
      <ul className="mt-5 space-y-3 text-sm">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="link-line pb-0.5 hover:text-white">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
