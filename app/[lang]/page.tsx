import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Amenities } from "@/components/sections/Amenities";
import { Concierge } from "@/components/sections/Concierge";
import { FindUs } from "@/components/sections/FindUs";
import { Gallery } from "@/components/sections/Gallery";
import { GiftCertificates } from "@/components/sections/GiftCertificates";
import { GoodToKnow } from "@/components/sections/GoodToKnow";
import { BrandBand, Hero } from "@/components/sections/Hero";
import { LaCappella } from "@/components/sections/LaCappella";
import { PrivateDinners } from "@/components/sections/PrivateDinners";
import { Suites } from "@/components/sections/Suites";
import { Weddings } from "@/components/sections/Weddings";
import { Welcome } from "@/components/sections/Welcome";
import { StructuredData } from "@/components/StructuredData";
import { getDictionary, isLocale } from "@/lib/i18n";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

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
        <Hero t={t} />
        <BrandBand lang={lang} t={t} />
        {/* The hotel leads: story, suites and amenities, then La Cappella and events. */}
        <Welcome lang={lang} t={t.welcome} />
        <Suites lang={lang} t={t.suites} />
        <Amenities lang={lang} t={t.amenities} />
        <LaCappella lang={lang} t={t.cappella} />
        <PrivateDinners lang={lang} t={t.privateDinner} />
        <Weddings lang={lang} t={t.weddings} gallery={t.gallery} />
        <Gallery lang={lang} t={t.gallery} />
        <GiftCertificates t={t.gifts} />
        <GoodToKnow t={t.goodToKnow} />
        <Concierge lang={lang} t={t.concierge} />
        <FindUs lang={lang} t={t.findUs} />
      </main>
      <Footer t={t.footer} recognition={t.authority.items} />
      <StructuredData lang={lang} description={t.meta.description} />
    </>
  );
}
