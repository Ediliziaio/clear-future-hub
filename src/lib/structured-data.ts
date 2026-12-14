import { showrooms, type ShowroomId } from "@/lib/showrooms";

export const SITE_URL = "https://www.bemade.shop";

const GEO: Record<ShowroomId, { lat: number; lng: number; cap: string; comune: string }> = {
  meda: { lat: 45.6603, lng: 9.1545, cap: "20821", comune: "Meda" },
  arcore: { lat: 45.6275, lng: 9.32, cap: "20862", comune: "Arcore" },
};

const INFRASETTIMANALI = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const WEEKEND = ["Saturday", "Sunday"];

const fascia = (dayOfWeek: string[], opens: string, closes: string) => ({
  "@type": "OpeningHoursSpecification",
  dayOfWeek,
  opens,
  closes,
});

/**
 * Gli orari differiscono fra i due showroom: Meda osserva la pausa pranzo
 * infrasettimanale, Arcore e aperto a orario continuato. Devono restare
 * allineati a `showrooms[id].hours`.
 */
const orariApertura: Record<ShowroomId, ReturnType<typeof fascia>[]> = {
  arcore: [fascia([...INFRASETTIMANALI, ...WEEKEND], "10:00", "19:00")],
  meda: [
    fascia(INFRASETTIMANALI, "09:00", "12:30"),
    fascia(INFRASETTIMANALI, "14:00", "19:00"),
    fascia(WEEKEND, "10:00", "19:00"),
  ],
};

/** Province lombarde in cui consegniamo e montiamo. */
const areaServita = [
  "Milano",
  "Monza e Brianza",
  "Como",
  "Lecco",
  "Bergamo",
  "Varese",
  "Brescia",
  "Pavia",
  "Cremona",
  "Mantova",
  "Lodi",
  "Sondrio",
].map((provincia) => ({ "@type": "AdministrativeArea", name: provincia }));

export const showroomSchema = (id: ShowroomId) => {
  const showroom = showrooms[id];
  const geo = GEO[id];

  return {
    "@context": "https://schema.org",
    "@type": "FurnitureStore",
    "@id": `${SITE_URL}${showroom.path}#showroom`,
    name: `BeMade — Showroom ${showroom.name}`,
    description: id === "meda"
      ? "Showroom e laboratorio BeMade di Meda: qui vengono realizzati i divani artigianali su misura."
      : "Showroom BeMade di Arcore: qui puoi provare e configurare i divani su misura prodotti nel laboratorio di Meda.",
    url: `${SITE_URL}${showroom.path}`,
    telephone: showroom.phone.replace("tel:", ""),
    image: `${SITE_URL}/og-image.jpg`,
    priceRange: "€€",
    currenciesAccepted: "EUR",
    address: {
      "@type": "PostalAddress",
      streetAddress: showroom.address,
      postalCode: geo.cap,
      addressLocality: geo.comune,
      addressRegion: "MB",
      addressCountry: "IT",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: geo.lat,
      longitude: geo.lng,
    },
    openingHoursSpecification: orariApertura[id],
    areaServed: areaServita,
    hasMap: showroom.mapsUrl,
    parentOrganization: { "@id": `${SITE_URL}#organizzazione` },
  };
};

export const organizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}#organizzazione`,
  name: "BeMade",
  legalName: "BeMade S.r.l.",
  url: SITE_URL,
  logo: `${SITE_URL}/og-image.jpg`,
  description:
    "Produzione artigianale di divani su misura Made in Brianza, con vendita diretta dalla fabbrica e showroom a Meda e Arcore.",
  vatID: "12261400969",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Via Marco Polo, 37",
    postalCode: "20821",
    addressLocality: "Meda",
    addressRegion: "MB",
    addressCountry: "IT",
  },
  areaServed: areaServita,
});

export const faqSchema = (faq: { domanda: string; risposta: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map(({ domanda, risposta }) => ({
    "@type": "Question",
    name: domanda,
    acceptedAnswer: { "@type": "Answer", text: risposta },
  })),
});

export const breadcrumbSchema = (percorso: { nome: string; url: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: percorso.map(({ nome, url }, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: nome,
    item: `${SITE_URL}${url}`,
  })),
});
