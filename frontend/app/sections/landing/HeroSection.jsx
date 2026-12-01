"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Briefcase,
  Users,
  Layers,
  Award,
} from "lucide-react";
import { getMediaUrl } from "@/app/utils/getAssetsUrl";

const FALLBACK_BANNERS = ["/images/banner1.png"];

const TRUST_HIGHLIGHTS = [
  { icon: Briefcase, label: "350+ Hiring Partners" },
  { icon: Users, label: "1:15 Live Mentorship" },
  { icon: Layers, label: "Production Capstones" },
  { icon: Award, label: "Career Placement Cell" },
];

export default function HeroSection({ displayBrand, settings }) {
  const rawBanners =
    settings?.heroBanners &&
    Array.isArray(settings.heroBanners) &&
    settings.heroBanners.length > 0
      ? settings.heroBanners
      : FALLBACK_BANNERS;

  const totalSlides = rawBanners.length;
  const trackRef = useRef(null);
  const pendingTargetRef = useRef(null);
  const lastSettledRef = useRef(0);
  const userInitiatedRef = useRef(false);

  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hoverOrFocus, setHoverOrFocus] = useState(false);
  const [liveMessage, setLiveMessage] = useState("");

  const prefersReducedMotion = useCallback(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const scrollToSlide = useCallback(
    (index, { announce = false } = {}) => {
      const track = trackRef.current;
      if (!track || totalSlides <= 1) return;
      const targetIndex = ((index % totalSlides) + totalSlides) % totalSlides;
      pendingTargetRef.current = targetIndex;
      userInitiatedRef.current = announce;
      setActiveSlide(targetIndex);

      track.scrollTo({
        left: targetIndex * track.clientWidth,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    },
    [prefersReducedMotion, totalSlides]
  );

  // Sync active indicator on native swipe/scroll & settle status announcements
  useEffect(() => {
    const track = trackRef.current;
    if (!track || totalSlides <= 1) return;

    let rafId = null;
    let settleTimer = null;

    const handleSettle = () => {
      const width = track.clientWidth || 1;
      const settledIndex = Math.max(
        0,
        Math.min(totalSlides - 1, Math.round(track.scrollLeft / width))
      );

      if (
        pendingTargetRef.current !== null &&
        settledIndex !== pendingTargetRef.current
      ) {
        return;
      }

      pendingTargetRef.current = null;
      setActiveSlide(settledIndex);

      if (settledIndex !== lastSettledRef.current) {
        lastSettledRef.current = settledIndex;
        if (userInitiatedRef.current) {
          setLiveMessage(`Slide ${settledIndex + 1} of ${totalSlides}`);
          userInitiatedRef.current = false;
        }
      }
    };

    const onScroll = () => {
      if (pendingTargetRef.current === null) {
        if (!rafId) {
          rafId = requestAnimationFrame(() => {
            rafId = null;
            const width = track.clientWidth || 1;
            const nearest = Math.max(
              0,
              Math.min(totalSlides - 1, Math.round(track.scrollLeft / width))
            );
            setActiveSlide((prev) => (prev === nearest ? prev : nearest));
          });
        }
      }

      if (!("onscrollend" in window)) {
        clearTimeout(settleTimer);
        settleTimer = setTimeout(handleSettle, 120);
      }
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    if ("onscrollend" in window) {
      track.addEventListener("scrollend", handleSettle);
    }

    return () => {
      track.removeEventListener("scroll", onScroll);
      if ("onscrollend" in window) {
        track.removeEventListener("scrollend", handleSettle);
      }
      if (rafId) cancelAnimationFrame(rafId);
      clearTimeout(settleTimer);
    };
  }, [totalSlides]);

  // Auto-advance when unpaused, not hovered/focused, and reduced motion is off
  useEffect(() => {
    if (totalSlides <= 1 || paused || hoverOrFocus || prefersReducedMotion()) {
      return;
    }
    const timer = setInterval(() => {
      const baseIndex =
        pendingTargetRef.current !== null ? pendingTargetRef.current : activeSlide;
      scrollToSlide(baseIndex + 1, { announce: false });
    }, 5500);
    return () => clearInterval(timer);
  }, [activeSlide, hoverOrFocus, paused, prefersReducedMotion, scrollToSlide, totalSlides]);

  const goPrev = () => {
    const base =
      pendingTargetRef.current !== null ? pendingTargetRef.current : activeSlide;
    scrollToSlide(base - 1, { announce: true });
  };

  const goNext = () => {
    const base =
      pendingTargetRef.current !== null ? pendingTargetRef.current : activeSlide;
    scrollToSlide(base + 1, { announce: true });
  };

  return (
    <section
      aria-roledescription={totalSlides > 1 ? "carousel" : undefined}
      aria-label="Featured Banners"
      onMouseEnter={() => setHoverOrFocus(true)}
      onMouseLeave={() => setHoverOrFocus(false)}
      onFocusCapture={() => setHoverOrFocus(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setHoverOrFocus(false);
        }
      }}
      className="relative w-full bg-[#F8FAFC] pb-6 sm:pb-8 group/hero"
    >
      {/* Full-Width Carousel Stage */}
      <div className="relative w-full bg-white">
        <div
          ref={trackRef}
          tabIndex={totalSlides > 1 ? 0 : undefined}
          role="group"
          aria-label="Banner Slides"
          className="flex w-full overflow-x-auto snap-x snap-mandatory no-scrollbar overscroll-x-contain touch-pan-x motion-safe:scroll-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0745F2]"
        >
          {rawBanners.map((banner, idx) => {
            const resolvedSrc = banner.startsWith("/images/")
              ? banner
              : getMediaUrl(banner);
            const isFirst = idx === 0;

            return (
              <div
                key={`${banner}-${idx}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} of ${totalSlides}`}
                className="relative shrink-0 w-full snap-center h-[215px] sm:h-[340px] md:h-[420px] lg:h-[510px] xl:h-[540px] overflow-hidden bg-slate-100"
              >
                <img
                  src={resolvedSrc}
                  alt={`${displayBrand} Banner ${idx + 1}`}
                  fetchPriority={isFirst ? "high" : "low"}
                  loading={isFirst ? undefined : "lazy"}
                  className="w-full h-full object-fill block select-none"
                  draggable={false}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/images/banner1.png";
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Sleek Glassmorphic Prev / Next Controls */}
        {totalSlides > 1 && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-between px-3 sm:px-6 z-10">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous banner"
              className="pointer-events-auto touch-manipulation w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/90 hover:bg-white text-[#0D133D] border border-slate-200/80 shadow-[0_10px_28px_rgba(13,19,61,0.22)] backdrop-blur-md flex items-center justify-center lg:opacity-0 lg:group-hover/hero:opacity-100 focus-visible:opacity-100 hover:scale-105 active:scale-95 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0745F2]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next banner"
              className="pointer-events-auto touch-manipulation w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/90 hover:bg-white text-[#0D133D] border border-slate-200/80 shadow-[0_10px_28px_rgba(13,19,61,0.22)] backdrop-blur-md flex items-center justify-center lg:opacity-0 lg:group-hover/hero:opacity-100 focus-visible:opacity-100 hover:scale-105 active:scale-95 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0745F2]"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      {/* Screen-reader live announcement */}
      <p className="sr-only" role="status" aria-live="polite">
        {liveMessage}
      </p>

      {/* Bottom Trust & Carousel Controls Dock (zero overlap with banner artwork) */}
      <div className="w-full bg-white border-y border-slate-200/80 shadow-[0_6px_24px_-12px_rgba(13,19,61,0.08)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex flex-wrap items-center justify-between gap-3">
          {/* Institution Trust Strip */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
            {TRUST_HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold text-[#0D133D]"
              >
                <span className="w-5 h-5 rounded-md bg-[#0745F2]/10 text-[#0745F2] flex items-center justify-center shrink-0">
                  <Icon className="w-3 h-3" />
                </span>
                <span>{label}</span>
              </div>
            ))}
          </div>

          {/* Slide Navigation Controls */}
          {totalSlides > 1 && (
            <div className="flex items-center gap-2 ml-auto">
              <nav aria-label="Choose a banner slide" className="flex items-center gap-1">
                {rawBanners.map((_, idx) => {
                  const isActive = idx === activeSlide;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => scrollToSlide(idx, { announce: true })}
                      aria-label={`Go to banner ${idx + 1} of ${totalSlides}`}
                      aria-current={isActive ? "true" : undefined}
                      className="touch-manipulation p-1.5 rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0745F2]"
                    >
                      <span
                        className={`block h-2 rounded-full transition-all duration-300 ${
                          isActive
                            ? "w-7 bg-[#0745F2]"
                            : "w-2 bg-slate-300 hover:bg-slate-400"
                        }`}
                      />
                    </button>
                  );
                })}
              </nav>

              <span className="font-[family-name:var(--font-mono)] text-[11px] font-semibold text-slate-500 tabular-nums px-1.5">
                {String(activeSlide + 1).padStart(2, "0")}/
                {String(totalSlides).padStart(2, "0")}
              </span>

              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Play banner slideshow" : "Pause banner slideshow"}
                className="touch-manipulation w-7 h-7 rounded-full border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[#0D133D] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0745F2]"
              >
                {paused ? (
                  <Play className="w-3 h-3 ml-0.5" />
                ) : (
                  <Pause className="w-3 h-3" />
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
