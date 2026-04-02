export const INSTAGRAM_URL = "https://www.instagram.com/softszncollective";
export const TIKTOK_URL =
  "https://www.tiktok.com/@softszncollective_?_r=1&_t=ZN-95BYPb5nQPu";

export const AGE_RANGES = ["23–24", "25–29", "30–34", "35–39", "40–45", "45+"];

export type EventStatus = "upcoming" | "coming-soon";

export interface SznEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  location: string;
  genres: string[];
  description: string;
  status: EventStatus;
}

export const EVENTS: SznEvent[] = [
  {
    id: "szn-01",
    title: "SZN 01: The Golden Hour",
    date: "Saturday, 9 May 2026",
    time: "14:00 – 20:00",
    venue: "Barracuda Rooftop",
    location: "Malta",
    genres: ["Afrobeats", "R&B", "Latin", "Caribbean"],
    description:
      "Our debut. A sun-soaked afternoon of brunch, cocktails and curated sounds on the Mediterranean coast.",
    status: "upcoming",
  },
];

export const GENRES = [
  { label: "Afrobeats", icon: "🎵" },
  { label: "R&B", icon: "🎤" },
  { label: "Latin", icon: "🎶" },
  { label: "Caribbean", icon: "🌴" },
  { label: "Reggae", icon: "✨" },
] as const;
