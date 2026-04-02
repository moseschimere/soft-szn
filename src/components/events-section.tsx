import { ArrowRight } from "lucide-react";
import { EVENTS, type SznEvent } from "@/lib/constants";

function EventCard({ event }: { event: SznEvent }) {
  const [weekday, rest] = event.date.split(", ");
  const dateParts = rest?.split(" ") ?? [];
  const day = dateParts[0] ?? "";
  const month = dateParts[1] ?? "";

  return (
    <a
      href="#join"
      className="group flex items-center gap-6 md:gap-10 py-8 border-b border-border/60 last:border-b-0 transition-colors hover:opacity-80"
    >
      {/* Date block */}
      <div className="flex-shrink-0 w-20 md:w-24 text-center">
        <p className="text-3xl md:text-4xl font-bold leading-none">{day}</p>
        <p className="text-xs md:text-sm font-medium text-muted-foreground uppercase tracking-wider mt-1">
          {month}
        </p>
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3 mb-1">
          <h3 className="text-lg md:text-xl font-bold truncate group-hover:text-primary transition-colors">
            {event.title}
          </h3>
          {event.status === "upcoming" && (
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-primary/15 text-primary text-[10px] font-semibold uppercase tracking-wider border border-primary/25 flex-shrink-0">
              Next Up
            </span>
          )}
        </div>
        <p className="text-sm text-muted-foreground truncate">
          {event.venue} &middot; {event.time}
        </p>
      </div>

      {/* Arrow */}
      <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all flex-shrink-0" />
    </a>
  );
}

export function EventsSection() {
  return (
    <section id="events" aria-label="Upcoming events in Malta" className="py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-6 md:px-10">
        <div className="text-center mb-14">
          <p className="text-primary font-semibold tracking-[0.2em] uppercase text-xs mb-4">
            Community &amp; Events
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Upcoming Seasons
          </h2>
        </div>

        <div className="border-t border-border/60">
          {EVENTS.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </section>
  );
}
