import type { Metadata } from "next";
import { Providers } from "@/components/providers";
import "./globals.css";

const SITE_URL = "https://softszncollective.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Soft Szn Collective | Premium Lounge Events in Malta",
    template: "%s | Soft Szn Collective",
  },
  description:
    "Curated lounge events in Malta featuring Afrobeats, Latin, R&B and more. Premium brunch parties, rooftop sets and real connection. 23+.",
  keywords: [
    "Malta events",
    "Afrobeats Malta",
    "brunch party Malta",
    "lounge events Malta",
    "R&B events Malta",
    "Soft Szn Collective",
    "premium events Malta",
    "day party Malta",
    "rooftop events Malta",
    "Mediterranean events",
    "brunch and beats",
    "diaspora events Malta",
    "Latin music Malta",
    "Caribbean music Malta",
  ],
  authors: [{ name: "Soft Szn Collective", url: SITE_URL }],
  creator: "Soft Szn Collective",
  publisher: "Soft Szn Collective",
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: "/favicon.jpg",
    apple: "/favicon.jpg",
  },
  openGraph: {
    type: "website",
    locale: "en_MT",
    url: SITE_URL,
    siteName: "Soft Szn Collective",
    title: "Soft Szn Collective | Premium Lounge Events in Malta",
    description:
      "Curated events where Afro, Caribbean & Latin sounds meet Mediterranean sun. Afrobeats · R&B · Latin · Brunch · 23+.",
    images: [
      {
        url: "/hero-bg.jpg",
        width: 1200,
        height: 630,
        alt: "Soft Szn Collective | Premium lounge events in Malta",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@softszncollective",
    creator: "@softszncollective",
    title: "Soft Szn Collective | Premium Lounge Events in Malta",
    description:
      "Curated events where Afro, Caribbean & Latin sounds meet Mediterranean sun. Afrobeats · R&B · Latin · Brunch · 23+.",
    images: ["/hero-bg.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
