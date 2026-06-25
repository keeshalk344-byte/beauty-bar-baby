import { useEffect } from "react";
import { contacts } from "../data/contacts";

type SeoProps = {
  title: string;
  description: string;
};

export function Seo({ title, description }: SeoProps) {
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [title, description]);

  return null;
}

export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: contacts.name,
    telephone: contacts.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: contacts.city,
      streetAddress: "Советская улица, 75",
      addressRegion: "Владимирская область",
      addressCountry: "RU",
    },
    openingHours: "Mo-Su 09:00-21:00",
    url: window.location.origin,
    hasMap: contacts.yandexMapsUrl,
  };

  return <script type="application/ld+json">{JSON.stringify(schema)}</script>;
}
