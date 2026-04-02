import Image from "next/image";
import { Music, UtensilsCrossed, Users } from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: Music,
    title: "Curated Sounds",
    description:
      "Afrobeats, Latin, R&B and more. Handpicked sets that soundtrack the perfect afternoon.",
    image: "/assets/barracuda-venue.jpeg",
    imageAlt: "Barracuda Building rooftop venue at night with guests on multiple levels",
  },
  {
    icon: UtensilsCrossed,
    title: "Premium Brunch",
    description:
      "Good food, better cocktails. Every event is built around a menu worth showing up early for.",
    image: "/assets/sushi-cocktails.jpeg",
    imageAlt: "Sushi and cocktails spread at a Soft Szn brunch event",
  },
  {
    icon: Users,
    title: "Real Connection",
    description:
      "No strangers, just people you haven't met yet. Intimate gatherings designed for conversation.",
    image: "/assets/friends-waterfront.jpeg",
    imageAlt: "Friends enjoying drinks by the waterfront at a Soft Szn event",
  },
];

export function Highlights() {
  return (
    <section aria-label="Event highlights" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold tracking-[0.2em] uppercase text-xs mb-4">
            Highlights
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">
            What to expect
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.title}
              className="glass-card rounded-3xl overflow-hidden"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-8 md:p-10 text-center">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
