"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { Clock, Menu, MessageCircle, Phone, X } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { ConciergeLink } from "@/components/ui/ConciergeLink";
import { mainNav } from "@/data/navigation";
import { site } from "@/data/site";
import { whatsappUrl } from "@/lib/booking";
import { locales, type Dictionary, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const SCROLL_THRESHOLD = 48;

function subscribeScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}
const getScrolled = () => window.scrollY > SCROLL_THRESHOLD;
const getScrolledServer = () => false;

export function Header({
  lang,
  t,
}: {
  lang: Locale;
  t: Pick<Dictionary, "nav" | "topBar">;
}) {
  const scrolled = useSyncExternalStore(subscribeScroll, getScrolled, getScrolledServer);
  const [open, setOpen] = useState(false);
  const solid = scrolled || open;

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", close);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Top bar: collapses once the page scrolls */}
      <div
        className={cn(
          "overflow-hidden bg-charcoal text-ivory/80 transition-[height] duration-500 ease-(--ease-luxe)",
          scrolled ? "h-0" : "h-9",
        )}
      >
        <div className="container-x flex h-9 items-center justify-between gap-4 text-[0.66rem] font-medium uppercase tracking-[0.18em]">
          <p className="flex items-center gap-2">
            <Clock aria-hidden className="size-3.5 text-gold" />
            <span className="hidden sm:inline">{t.topBar.hours}</span>
            <span className="sm:hidden">La Cappella · {t.topBar.hoursShort}</span>
          </p>
          <div className="flex items-center gap-5">
            <a href={site.phone.href} className="hidden items-center gap-2 hover:text-gold-light md:flex">
              <Phone aria-hidden className="size-3.5 text-gold" />
              {site.phone.display}
            </a>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-gold-light"
            >
              <MessageCircle aria-hidden className="size-3.5 text-gold" />
              <span className="hidden sm:inline">{t.topBar.whatsapp}</span> {site.whatsapp.display}
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div
        className={cn(
          "transition-[background-color,box-shadow,color] duration-500 ease-(--ease-luxe)",
          solid
            ? "bg-ivory/95 text-charcoal shadow-[0_1px_0_rgb(28_25_23/0.08)] backdrop-blur-md"
            : "bg-transparent text-ivory",
        )}
      >
        <nav className="container-x flex h-[4.5rem] items-center justify-between gap-6" aria-label="Main">
          <a href="#top" aria-label={t.nav.home} onClick={closeMenu} className="shrink-0">
            <Logo tagline={t.nav.tagline} />
          </a>

          <ul className="hidden items-center gap-5 xl:flex 2xl:gap-7">
            {mainNav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="link-line whitespace-nowrap pb-1 text-[0.68rem] font-medium uppercase tracking-[0.12em] 2xl:text-[0.72rem] 2xl:tracking-[0.16em]"
                >
                  {t.nav.links[item.key]}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3 sm:gap-4">
            <LanguageSwitch lang={lang} label={t.nav.language} />
            <ConciergeLink
              category="stay"
              className={cn(
                "btn btn-sm hidden md:inline-flex xl:hidden 2xl:inline-flex",
                solid ? "btn-outline" : "btn-outline-light",
              )}
            >
              {t.nav.enquire}
            </ConciergeLink>
            <a href="#reserve" className="btn btn-primary btn-sm hidden sm:inline-flex">
              {t.nav.reserve}
            </a>
            <button
              type="button"
              className="-mr-2 grid size-11 place-items-center xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile / tablet menu */}
      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-x-0 bottom-0 overflow-y-auto bg-ivory text-charcoal transition-[opacity,visibility] duration-300 xl:hidden",
          scrolled ? "top-[4.5rem]" : "top-[6.75rem]",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <div className="container-x flex min-h-full flex-col py-8">
          <ul className="flex flex-col">
            {mainNav.map((item) => (
              <li key={item.href} className="border-b border-sand">
                <a href={item.href} onClick={closeMenu} className="block py-4 font-serif text-3xl">
                  {t.nav.links[item.key]}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid grid-cols-2 gap-3">
            <ConciergeLink category="stay" onNavigate={closeMenu} className="btn btn-outline">
              {t.nav.enquire}
            </ConciergeLink>
            <a href="#reserve" onClick={closeMenu} className="btn btn-primary">
              {t.nav.reserve}
            </a>
          </div>
          <div className="mt-auto space-y-2 pt-10 text-sm text-muted">
            <p>{t.topBar.hours}</p>
            <p>
              <a href={site.phone.href}>{site.phone.display}</a>
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

function LanguageSwitch({ lang, label }: { lang: Locale; label: string }) {
  const router = useRouter();
  return (
    <div role="group" aria-label={label} className="flex items-center text-[0.7rem] font-semibold tracking-[0.18em]">
      {locales.map((locale, i) => (
        <span key={locale} className="flex items-center">
          {i > 0 ? (
            <span aria-hidden className="px-1.5 opacity-50">
              ·
            </span>
          ) : null}
          <a
            href={`/${locale}`}
            lang={locale}
            hrefLang={locale}
            aria-current={locale === lang ? "true" : undefined}
            className={cn(
              "py-2 uppercase transition-opacity",
              locale === lang ? "opacity-100 underline decoration-gold underline-offset-[6px]" : "opacity-55 hover:opacity-100",
            )}
            onClick={(event) => {
              event.preventDefault();
              if (locale === lang) return;
              // Keep the visitor on the same section when switching language.
              router.push(`/${locale}${window.location.hash}`);
            }}
          >
            {locale}
          </a>
        </span>
      ))}
    </div>
  );
}
