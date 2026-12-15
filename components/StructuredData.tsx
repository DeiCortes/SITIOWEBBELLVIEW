import { media } from "@/data/media";
import { site } from "@/data/site";
import type { Locale } from "@/lib/i18n";

/** schema.org JSON-LD for the hotel and its restaurant (rich results in search engines). */
export function StructuredData({ lang, description }: { lang: Locale; description: string }) {
  const address = {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: "Jalisco",
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  };

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Hotel",
        "@id": `${site.url}/#hotel`,
        name: site.name,
        description,
        url: `${site.url}/${lang}`,
        image: `${site.url}${media.hero.poster.src}`,
        logo: `${site.url}${site.logo.src}`,
        sameAs: Object.values(site.social),
        telephone: site.phone.display,
        email: site.email,
        address,
        numberOfRooms: 7,
        petsAllowed: false,
      },
      {
        "@type": "Restaurant",
        "@id": `${site.url}/#la-cappella`,
        name: site.restaurant,
        servesCuisine: "Italian",
        url: `${site.url}/${lang}#la-cappella`,
        telephone: site.phone.display,
        address,
        openingHours: "Mo-Su 17:00-23:00",
        acceptsReservations: true,
        containedInPlace: { "@id": `${site.url}/#hotel` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
