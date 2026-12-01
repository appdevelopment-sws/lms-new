"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getMediaUrl } from "@/app/utils/getAssetsUrl";

const FALLBACK_BANNERS = [
  "/images/banner1.png",
  // "/images/banner2.png",
  // "/images/modernLab.png",
];

export default function HeroSection({ displayBrand, settings }) {
  const rawBanners =
    settings?.heroBanners &&
    Array.isArray(settings.heroBanners) &&
    settings.heroBanners.length > 0
      ? settings.heroBanners
      : FALLBACK_BANNERS;

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (rawBanners.length <= 1) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % rawBanners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [rawBanners.length]);

  const currentBanner = rawBanners[activeSlide] || FALLBACK_BANNERS[0];
  const resolvedSrc = currentBanner.startsWith("http")
    ? currentBanner
    : currentBanner.startsWith("/images/")
    ? currentBanner
    : getMediaUrl(currentBanner);

  const goPrev = () =>
    setActiveSlide((prev) => (prev - 1 + rawBanners.length) % rawBanners.length);
  const goNext = () =>
    setActiveSlide((prev) => (prev + 1) % rawBanners.length);

  return (
    <section
      aria-label="Featured Banners"
      className="relative w-full pt-[65px] bg-[#031D8A]"
    >
      <div className="relative w-full aspect-[16/5] min-h-[200px] max-h-[600px] overflow-hidden bg-[#031D8A]">
        <img
          src={resolvedSrc}
          alt={`${displayBrand} Banner ${activeSlide + 1}`}
          className="w-full h-full object-cover object-center transition-opacity duration-500"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/images/banner1.png";
          }}
        />

        {/* Prev / Next Arrows */}
        {rawBanners.length > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous banner"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 hover:bg-black/65 text-white flex items-center justify-center backdrop-blur-sm transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next banner"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 hover:bg-black/65 text-white flex items-center justify-center backdrop-blur-sm transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Slide Indicator Dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/35 backdrop-blur-sm">
              {rawBanners.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Go to banner ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === activeSlide
                      ? "w-7 bg-white"
                      : "w-2 bg-white/50 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
