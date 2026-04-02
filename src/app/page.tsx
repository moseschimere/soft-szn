import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Highlights } from "@/components/highlights";

import { EventsSection } from "@/components/events-section";
import { SignupForm } from "@/components/signup-form";
import { SiteFooter } from "@/components/site-footer";
import { StructuredData } from "@/components/structured-data";

function SectionDivider() {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-10">
      <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <StructuredData />
      <Navbar />

      <main>
        <Hero />

        <About />
        <SectionDivider />

        <Highlights />
        <SectionDivider />

        <EventsSection />
        <SectionDivider />

        <section id="join" aria-label="Sign up to Soft Szn Collective" className="py-24 md:py-32">
          <div className="max-w-2xl mx-auto px-6 md:px-10">
            <div className="text-center mb-12">
              <p className="text-primary font-semibold tracking-[0.2em] uppercase text-xs mb-4">
                Don&apos;t miss out
              </p>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Join the Collective
              </h2>
              <p className="text-muted-foreground text-lg">
                Be the first to know about upcoming events, early-bird access and
                exclusive invites.
              </p>
            </div>

            <div className="glass-card rounded-3xl p-8 md:p-10">
              <SignupForm />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
