"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      aria-label="Main navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass-card border-b border-border/40"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Image
            src="/logo-box.jpg"
            alt="Soft Szn Collective"
            width={40}
            height={40}
            className="rounded-full object-cover"
          />
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a
            href="#story"
            className={`text-xs font-medium tracking-[0.15em] uppercase transition-colors ${
              scrolled
                ? "text-foreground/70 hover:text-foreground"
                : "text-white/70 hover:text-white"
            }`}
          >
            About
          </a>
          <a
            href="#events"
            className={`text-xs font-medium tracking-[0.15em] uppercase transition-colors ${
              scrolled
                ? "text-foreground/70 hover:text-foreground"
                : "text-white/70 hover:text-white"
            }`}
          >
            Events
          </a>
          <a
            href="#join"
            className={`text-xs font-medium tracking-[0.15em] uppercase transition-colors ${
              scrolled
                ? "text-foreground/70 hover:text-foreground"
                : "text-white/70 hover:text-white"
            }`}
          >
            Join
          </a>
        </div>

        <a
          href="#join"
          className={`text-xs font-medium tracking-[0.1em] uppercase px-5 py-2.5 rounded-full transition-all ${
            scrolled
              ? "bg-primary text-primary-foreground hover:bg-primary/90"
              : "bg-white/15 text-white backdrop-blur-sm border border-white/20 hover:bg-white/25"
          }`}
        >
          Join the Collective
        </a>
      </div>
    </nav>
  );
}
