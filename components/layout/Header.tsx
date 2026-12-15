"use client";

import { Fragment, useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Clock, Menu, MessageCircle, Phone, X } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { ConciergeLink } from "@/components/ui/ConciergeLink";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { mainNav, navHref } from "@/data/navigation";
import { site } from "@/data/site";
import { whatsappUrl } from "@/lib/booking";
import { locales, type Dictionary, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

function subscribeScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}
const getScrolled = () => window.scrollY > 40;
const getScrolledServer = () => false;

/**
 * White top bar (hours, phone, WhatsApp, social) that scrolls away,
 * followed by the white sticky navigation bar with the official crest.
 */
export function Header({ lang, t }: { lang: Locale; t: Pick<Dictionary, "nav" | "topBar"> }) {
  const scrolled = useSyncExternalStore(subscribeScroll, getScrolled, getScrolledServer);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const onHome = pathname === `/${lang}` || pathname === `/${lang}/`;
  const isCurrent = (href: string) => href.startsWith("/") && pathname === navHref(href, lang);

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", close);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <>
      {/* Top bar */}
      <div className="border-b border-line bg-white text-wine">
        <div className="container-x flex h-10 items-center justify-between gap-4 text-[0.66rem] font-medium uppercase tracking-[0.16em]">
          <p className="flex items-center gap-2">
            <Clock aria-hidden className="size-3.5" />
            <span className="hidden sm:inline">{t.topBar.hours}</span>
            <span className="sm:hidden">La Cappella · {t.topBar.hoursShort}</span>
          </p>
          <div className="flex items-center divide-x divide-line">
            <a href={site.phone.href} className="hidden items-center gap-2 px-4 hover:text-wine-dark md:flex">
              <Phone aria-hidden className="size-3.5" />
              {site.phone.display}
            </a>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 hover:text-wine-dark max-sm:pr-0"
            >
              <MessageCircle aria-hidden className="size-3.5" />
              <span className="hidden sm:inline">{t.topBar.whatsapp}</span> {site.whatsapp.display}
            </a>
            <SocialIcons className="hidden pl-3 sm:flex" />
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <header
        className={cn(
          "sticky top-0 z-50 bg-white transition-shadow duration-300",
          scrolled || open ? "shadow-[0_1px_0_var(--color-line),0_10px_30px_-20px_rgb(110_20_24/0.35)]" : "shadow-[0_1px_0_var(--color-line)]",
        )}
      >
        <nav className="container-x flex h-20 items-center justify-between gap-6" aria-label="Main">
          <Link href={onHome ? "#top" : `/${lang}`} aria-label={t.nav.home} onClick={closeMenu} className="shrink-0">
            <Logo priority className="h-12 sm:h-14" />
          </Link>

          <ul className="hidden items-center xl:flex">
            {mainNav.map((item, i) => (
              <Fragment key={item.href}>
                {i > 0 ? <li aria-hidden className="h-4 w-px bg-line" /> : null}
                <li>
                  <Link
                    href={navHref(item.href, lang)}
                    aria-current={isCurrent(item.href) ? "page" : undefined}
                    className="link-line mx-3.5 whitespace-nowrap pb-0.5 font-sans text-[0.98rem] tracking-[0.01em] text-wine aria-[current=page]:font-medium 2xl:mx-4"
                  >
                    {t.nav.links[item.key]}
                  </Link>
                </li>
              </Fragment>
            ))}
          </ul>

          <div className="flex items-center gap-3 sm:gap-4">
            <LanguageSwitch lang={lang} label={t.nav.language} />
            <span aria-hidden className="hidden h-6 w-px bg-line md:block" />
            <ConciergeLink category="stay" className="btn btn-sm btn-outline hidden md:inline-flex xl:hidden 2xl:inline-flex">
              {t.nav.enquire}
            </ConciergeLink>
            <a href="#reserve" className="btn btn-primary btn-sm hidden sm:inline-flex">
              {t.nav.reserve}
            </a>
            <button
              type="button"
              className="-mr-2 grid size-11 place-items-center text-wine xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile / tablet menu: hangs below the sticky bar */}
        <div
          id="mobile-menu"
          className={cn(
            "absolute inset-x-0 top-full h-[calc(100svh-5rem)] overflow-y-auto border-t border-line bg-white transition-[opacity,visibility] duration-300 xl:hidden",
            open ? "visible opacity-100" : "invisible opacity-0",
          )}
        >
          <div className="container-x flex min-h-full flex-col py-6">
            <ul className="flex flex-col">
              {mainNav.map((item) => (
                <li key={item.href} className="border-b border-line">
                  <Link
                    href={navHref(item.href, lang)}
                    onClick={closeMenu}
                    aria-current={isCurrent(item.href) ? "page" : undefined}
                    className="block py-4 font-sans text-2xl text-wine aria-[current=page]:font-medium"
                  >
                    {t.nav.links[item.key]}
                  </Link>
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
            <div className="mt-auto flex items-end justify-between gap-4 pt-10 text-sm text-muted">
              <div className="space-y-1">
                <p>{t.topBar.hours}</p>
                <p>
                  <a href={site.phone.href}>{site.phone.display}</a>
                </p>
              </div>
              <SocialIcons className="text-wine" />
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

function LanguageSwitch({ lang, label }: { lang: Locale; label: string }) {
  const router = useRouter();
  const pathname = usePathname();
  // Same page in the other language: /en/la-cappella <-> /es/la-cappella.
  const rest = pathname.replace(new RegExp(`^/${lang}(?=/|$)`), "");
  return (
    <div role="group" aria-label={label} className="flex items-center text-[0.72rem] font-semibold tracking-[0.18em] text-wine">
      {locales.map((locale, i) => (
        <span key={locale} className="flex items-center">
          {i > 0 ? (
            <span aria-hidden className="px-1.5 opacity-40">
              ·
            </span>
          ) : null}
          <a
            href={`/${locale}${rest}`}
            lang={locale}
            hrefLang={locale}
            aria-current={locale === lang ? "true" : undefined}
            className={cn(
              "py-2 uppercase transition-opacity",
              locale === lang ? "underline decoration-wine underline-offset-[6px]" : "opacity-50 hover:opacity-100",
            )}
            onClick={(event) => {
              event.preventDefault();
              if (locale === lang) return;
              // Keep the visitor on the same section when switching language.
              router.push(`/${locale}${rest}${window.location.hash}`);
            }}
          >
            {locale}
          </a>
        </span>
      ))}
    </div>
  );
}
