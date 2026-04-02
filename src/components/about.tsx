"use client";

import Image from "next/image";
import { useEffect, useState, useCallback } from "react";

const CAROUSEL_IMAGES = [
  {
    src: "/assets/cocktail-branded.jpeg",
    alt: "Guest holding a Soft Szn branded cocktail",
  },
  {
    src: "/assets/Image-2026-03-24-at-10.51.38-PM-2.jpeg",
    alt: "Sushi roll platter with cocktails and guacamole in the background",
  },
  {
    src: "/assets/Image-2026-03-24-at-9.52.41-PM-2.jpeg",
    alt: "Hookah on the terrace at golden hour overlooking the bay",
  },
  {
    src: "/assets/Image-2026-03-24-at-9.52.42-PM-2.jpeg",
    alt: "Barracuda Building waterfront venue during golden hour",
  },
];

function AboutCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(-1);

  const advance = useCallback(() => {
    setActiveIndex((prev) => {
      setPrevIndex(prev);
      return (prev + 1) % CAROUSEL_IMAGES.length;
    });
  }, []);

  useEffect(() => {
    const id = setInterval(advance, 5000);
    return () => clearInterval(id);
  }, [advance]);

  return (
    <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
      {CAROUSEL_IMAGES.map((img, i) => {
        const isActive = i === activeIndex;
        const wasPrev = i === prevIndex;
        const visible = isActive || wasPrev;

        return (
          <div
            key={img.src}
            className="absolute inset-0"
            style={{
              opacity: isActive ? 1 : 0,
              transition: visible ? "opacity 1.8s ease-in-out" : "none",
              zIndex: isActive ? 2 : wasPrev ? 1 : 0,
              willChange: visible ? "opacity" : "auto",
            }}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover"
              style={{
                transform: isActive || wasPrev ? "scale(1.06)" : "scale(1)",
                transition: visible ? "transform 6s ease-out" : "none",
                willChange: visible ? "transform" : "auto",
              }}
              sizes="(max-width: 768px) 100vw, 50vw"
              priority={i === 0}
            />
          </div>
        );
      })}
    </div>
  );
}

export function About() {
  return (
    <section id="story" aria-label="About Soft Szn Collective" className="py-24 md:py-36">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Row 1: image left, text right */}
        <div className="grid md:grid-cols-2 gap-10 md:gap-20 items-center mb-24 md:mb-36">
          <AboutCarousel />
          <div>
            <p className="text-primary font-semibold tracking-[0.2em] uppercase text-xs mb-5">
              The Collective
            </p>
            <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-[0.95]">
              Where culture
              <br />
              meets coastline
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Soft Szn Collective is a community-first events brand creating
              premium lounge experiences across the Mediterranean. Think golden
              hour brunches, rooftop sets and the kind of energy you can&apos;t
              manufacture.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We bring together creatives, professionals and culture lovers from
              across the diaspora. Every event is an invitation to slow down,
              connect and move to the right sounds.
            </p>
          </div>
        </div>

        {/* Row 2: text left, image right */}
        <div className="grid md:grid-cols-2 gap-10 md:gap-20 items-center">
          <div className="order-2 md:order-1">
            <p className="text-primary font-semibold tracking-[0.2em] uppercase text-xs mb-5">
              The Sound
            </p>
            <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-[0.95]">
              Every set tells
              <br />
              a story
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Soft SZN Collective represents culture-led lifestyle events
              curating elevated, rooftop experiences where music, sunset and
              atmosphere meet.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              No filler. Just carefully selected sounds that match the energy
              of the room and the hour of the day.
            </p>
          </div>
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden order-1 md:order-2">
            <Image
              src="/assets/terrace-vibes.jpeg"
              alt="Terrace lounge atmosphere at a Soft Szn Collective venue"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
