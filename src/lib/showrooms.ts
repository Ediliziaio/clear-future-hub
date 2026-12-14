export const showrooms = {
  arcore: {
    name: "Arcore",
    hours: ["Lun–dom: 10:00–19:00"],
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
    hours: ["Lun–ven: 09:00–12:30 e 14:00–19:00", "Sab–dom: 10:00–19:00"],
    preposition: "a Meda",
    path: "/showroom-meda",
    address: "Via Marco Polo, 37",
    city: "20821 Meda (MB)",
    phone: "tel:+3903621583295",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=BeMade+Via+Marco+Polo+37+Meda+MB",
    calendarUrl: "https://app.ediliziaincloud.com/prenota/meda",
  },
} as const;

export type ShowroomId = keyof typeof showrooms;