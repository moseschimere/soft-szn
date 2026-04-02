"use client";

import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

const HERO_VIDEO_SRC = "/assets/hero-video.mp4";
/** Frame grab from hero-video.mp4 — keep in sync if the video is replaced */
const HERO_POSTER_SRC = "/assets/hero-poster.jpg";

function subscribeReducedMotion(cb: () => void) {
  const mq = globalThis.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getReducedMotionSnapshot() {
  return globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribeReducedMotion, getReducedMotionSnapshot, () => false);
}

function useSaveData() {
  const [saveData, setSaveData] = useState(false);
  useEffect(() => {
    const conn = (
      navigator as Navigator & {
        connection?: { saveData?: boolean };
      }
    ).connection;
    setSaveData(conn?.saveData === true);
  }, []);
  return saveData;
}

export function Hero() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const saveData = useSaveData();
  const useStaticBackground = prefersReducedMotion || saveData;

  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoDecodeError, setVideoDecodeError] = useState(false);
  const showStatic = useStaticBackground || videoDecodeError;

  const applyMutedInlinePlayback = useCallback((video: HTMLVideoElement) => {
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
  }, []);

  const tryPlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    applyMutedInlinePlayback(video);
    void video.play().catch(() => {});
  }, [applyMutedInlinePlayback]);

  useEffect(() => {
    if (showStatic) return;

    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    applyMutedInlinePlayback(video);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            tryPlay();
          } else {
            video.pause();
          }
        }
      },
      { root: null, rootMargin: "0px", threshold: 0.01 },
    );

    observer.observe(section);

    const onVisibility = () => {
      if (document.visibilityState === "visible") tryPlay();
    };
    document.addEventListener("visibilitychange", onVisibility);

    const onCanPlay = () => tryPlay();
    video.addEventListener("canplay", onCanPlay);

    if (video.readyState >= 3) {
      tryPlay();
    }

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      video.removeEventListener("canplay", onCanPlay);
    };
  }, [showStatic, applyMutedInlinePlayback, tryPlay]);

  return (
    <section
      ref={sectionRef}
      aria-label="Welcome to Soft Szn Collective"
      className="relative min-h-screen flex items-end overflow-hidden"
    >
      {showStatic ? (
        <div className="absolute inset-0">
          <Image
            src={HERO_POSTER_SRC}
            alt=""
            fill
            className="object-cover object-center"
            sizes="100vw"
            priority
          />
        </div>
      ) : (
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster={HERO_POSTER_SRC}
          disablePictureInPicture
          className="absolute inset-0 w-full h-full object-cover object-center"
          style={{ transform: "translateZ(0)" }}
          onError={() => setVideoDecodeError(true)}
        >
          <source src={HERO_VIDEO_SRC} type="video/mp4" />
        </video>
      )}
      <div
        className="absolute inset-0 hero-overlay"
        style={{ transform: "translateZ(0)" }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 pb-20 md:pb-28">
        <h1
          className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.9] tracking-tight mb-6 animate-fade-in-up"
          style={{ animationDelay: "0.2s" }}
        >
          Where <span className="italic">sun</span>
          <br />
          meets <span className="italic">sound.</span>
        </h1>
        <p
          className="text-white/70 text-lg md:text-xl max-w-md leading-relaxed mb-8 animate-fade-in-up"
          style={{ animationDelay: "0.4s" }}
        >
          Rooftop experiences with live music, dining &amp; shisha.
          Afro, Caribbean &amp; Latin sounds.
        </p>
        <a
          href="#join"
          className="inline-block px-8 py-3.5 rounded-full bg-white/15 text-white font-medium text-sm tracking-wide uppercase backdrop-blur-sm border border-white/20 hover:bg-white/25 transition-all animate-fade-in-up"
          style={{ animationDelay: "0.55s" }}
        >
          Join the Collective
        </a>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 animate-fade-in" style={{ animationDelay: "0.8s" }}>
        <ChevronDown className="w-6 h-6 text-white/50 animate-bounce" aria-hidden="true" />
      </div>
    </section>
  );
}
