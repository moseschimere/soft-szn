import Image from "next/image";

const GALLERY_IMAGES = [
  {
    src: "/assets/cocktail-branded.jpeg",
    alt: "Guest enjoying a Soft Szn branded cocktail",
  },
  {
    src: "/assets/guacamole-chips.jpeg",
    alt: "Hand-made guacamole and chips at a Soft Szn gathering",
  },
];

export function Gallery() {
  return (
    <section aria-label="Event gallery" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold tracking-[0.2em] uppercase text-xs mb-4">
            The Vibe
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">
            See for yourself
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {GALLERY_IMAGES.map((img) => (
            <div
              key={img.src}
              className="relative aspect-[3/2] rounded-3xl overflow-hidden group"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
