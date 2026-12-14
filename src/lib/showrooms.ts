export const showrooms = {
  arcore: {
    name: "Arcore",
    preposition: "ad Arcore",
    path: "/showroom-arcore",
    address: "Via Felice Matteucci, 50",
    city: "20862 Arcore (MB)",
    phone: "tel:+393400567815",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=BeMade+Via+Felice+Matteucci+50+Arcore+MB",
    calendarUrl: "https://app.ediliziaincloud.com/prenota/arcore",
  },
  meda: {
    name: "Meda",
    preposition: "a Meda",
    path: "/showroom-meda",
    address: "Via Marco Polo, 37",
    city: "20821 Meda (MB)",
    phone: "tel:+3903621583295",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=BeMade+Via+Marco+Polo+37+Meda+MB",
    calendarUrl: null,
  },
} as const;

export type ShowroomId = keyof typeof showrooms;