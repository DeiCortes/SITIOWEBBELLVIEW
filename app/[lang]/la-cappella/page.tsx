import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CappellaMenus } from "@/components/cappella/CappellaMenus";
import {
  CappellaExperience,
  CappellaGallery,
  CappellaHero,
  CappellaLocation,
  CappellaPolicies,
  CappellaPrivateDinner,
  CappellaReviews,
} from "@/components/cappella/CappellaSections";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StructuredData } from "@/components/StructuredData";
import { cappellaHero } from "@/data/media";
import { getDictionary, isLocale, localeTags } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/la-cappella">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = getDictionary(lang).cappellaPage;
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: `/${lang}/la-cappella`,
      languages: { en: "/en/la-cappella", es: "/es/la-cappella", "x-default": "/en/la-cappella" },
    },
    openGraph: {
      type: "website",
      title: meta.title,
      description: meta.description,
      locale: localeTags[lang],
      url: `/${lang}/la-cappella`,
      images: [{ url: cappellaHero.src, alt: cappellaHero.alt[lang] }],
    },
  };
}

export default async function LaCappellaPage({ params }: PageProps<"/[lang]/la-cappella">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const p = t.cappellaPage;

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:px-4 focus:py-2"
      >
        {t.nav.skip}
      </a>
      <Header lang={lang} t={{ nav: t.nav, topBar: t.topBar }} />
      <main id="main">
        <CappellaHero lang={lang} t={p} booking={t.booking} />
        <CappellaExperience lang={lang} t={p.experience} />
        <section id="menus" aria-labelledby="lc-menus-title" className="section bg-pearl">
          <div className="container-x">
            <SectionHeading id="lc-menus-title" eyebrow={p.menus.eyebrow} title={p.menus.title} align="center" className="mb-12" />
            <CappellaMenus lang={lang} t={p.menus} labels={t.cappella.menus} />
          </div>
        </section>
        <CappellaPrivateDinner lang={lang} t={p.privateDinner} />
        <CappellaPolicies t={p} />
        <CappellaGallery lang={lang} t={p.gallery} galleryT={t.gallery} />
        <CappellaReviews t={p} />
        <CappellaLocation t={p.location} hours={p.hero.facts[0]} />
      </main>
      <Footer t={t.footer} recognition={t.authority.items} />
      <StructuredData lang={lang} description={p.meta.description} />
    </>
  );
}
