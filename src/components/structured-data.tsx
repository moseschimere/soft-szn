import { EVENTS, TIKTOK_URL } from "@/lib/constants";

const SITE_URL = "https://softszncollective.com";

function parseEventDate(dateStr: string): string {
  const cleaned = dateStr.replace(/^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday),?\s*/i, "");
  const parsed = new Date(cleaned);
  if (isNaN(parsed.getTime())) return new Date().toISOString();
  return parsed.toISOString();
}

function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Soft Szn Collective",
    url: SITE_URL,
    logo: `${SITE_URL}/logo-box.jpg`,
    description:
      "Curated lounge events in Malta featuring Afrobeats, Latin, R&B and more. Premium brunch parties, rooftop sets and real connection.",
    sameAs: ["https://www.instagram.com/softszncollective", TIKTOK_URL],
    areaServed: {
      "@type": "Country",
      name: "Malta",
    },
  };
}

function buildEventSchemas() {
  return EVENTS.map((event) => ({
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    description: event.description,
    startDate: parseEventDate(event.date),
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus:
      event.status === "upcoming"
        ? "https://schema.org/EventScheduled"
        : "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: event.venue,
      address: {
        "@type": "PostalAddress",
        addressLocality: event.venue.split(", ").pop() || "Malta",
        addressCountry: "MT",
      },
    },
    organizer: {
      "@type": "Organization",
      name: "Soft Szn Collective",
      url: SITE_URL,
    },
    offers: {
      "@type": "Offer",
      url: SITE_URL,
      availability: "https://schema.org/InStock",
    },
    performer: {
      "@type": "PerformingGroup",
      name: "Soft Szn Collective DJs",
    },
    image: `${SITE_URL}/hero-bg.jpg`,
  }));
}

function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Soft Szn Collective",
    url: SITE_URL,
    description:
      "Curated lounge events in Malta featuring Afrobeats, Latin, R&B and more.",
  };
}

export function StructuredData() {
  const schemas = [
    buildOrganizationSchema(),
    buildWebsiteSchema(),
    ...buildEventSchemas(),
  ];

  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
