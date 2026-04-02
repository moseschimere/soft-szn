import Image from "next/image";
import { INSTAGRAM_URL, TIKTOK_URL } from "@/lib/constants";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Top row */}
        <div className="grid md:grid-cols-3 gap-10 md:gap-16 mb-14">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/logo-box.jpg"
                alt="Soft Szn Collective"
                width={40}
                height={40}
                className="rounded-full object-cover"
              />
              <span className="text-sm font-semibold tracking-wide uppercase">
                Soft Szn Collective
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Premium lounge events across the Mediterranean. Afrobeats,
              R&amp;B and more.
            </p>
          </div>

          {/* Nav links */}
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold tracking-[0.15em] uppercase text-foreground mb-1">
              Navigate
            </p>
            <a href="#story" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              About
            </a>
            <a href="#events" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Events
            </a>
            <a href="#join" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Join the Collective
            </a>
          </div>

          {/* Social */}
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold tracking-[0.15em] uppercase text-foreground mb-1">
              Connect
            </p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Instagram
            </a>
            <a
              href={TIKTOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              TikTok
            </a>
            <a
              href={`mailto:Info.softszncollective@gmail.com`}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Info.softszncollective@gmail.com
            </a>
          </div>
        </div>

        {/* Bottom row */}
        <div className="border-t border-border/60 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground/60">
            &copy; {new Date().getFullYear()} Soft Szn Collective. All rights
            reserved.
          </p>
          <p className="text-xs text-muted-foreground/60">
            Malta &middot; Mediterranean
          </p>
        </div>
      </div>
    </footer>
  );
}
