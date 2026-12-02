"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Play,
  Sparkles,
} from "lucide-react";
import axiosInstance from "@/app/utils/axiosinterceptor";
import { getMediaUrl } from "@/app/utils/getAssetsUrl";

const FALLBACK_BANNERS = [
  {
    _id: "default-1",
    badgeText: "",
    title: "",
    subtitle: "",
    imageUrl: "/images/banner1.png",
    buttons: [],
  },
];

export default function HeroSection({ displayBrand, settings, onEnquire }) {
  const [banners, setBanners] = useState([]);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    let mounted = true;
    const fetchBanners = async () => {
      try {
        const res = await axiosInstance.get("/banners");
        if (
          mounted &&
          res.data?.success &&
          Array.isArray(res.data.banners) &&
          res.data.banners.length > 0
        ) {
          setBanners(res.data.banners);
          return;
        }
      } catch {
        // Fallback below
      }
      if (mounted) {
        if (
          Array.isArray(settings?.heroBanners) &&
          settings.heroBanners.length > 0
        ) {
          setBanners(
            settings.heroBanners.map((img, i) => ({
              _id: `legacy-${i}`,
              ...FALLBACK_BANNERS[0],
              imageUrl: img,
            }))
          );
        } else {
          setBanners(FALLBACK_BANNERS);
        }
      }
    };
    fetchBanners();
    return () => {
      mounted = false;
    };
  }, [settings?.heroBanners]);

  const slides = banners.length > 0 ? banners : FALLBACK_BANNERS;
  const totalSlides = slides.length;

  const nextSlide = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (totalSlides <= 1) return;
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [totalSlides, nextSlide]);

  const current = slides[activeSlide] || slides[0];

  const handleButtonClick = (e, btn) => {
    if (btn.url === "#callback" && typeof onEnquire === "function") {
      e.preventDefault();
      onEnquire();
    }
  };

  const getButtonClasses = (variant) => {
    if (variant === "secondary") {
      return "bg-[#0D133D] text-white border border-white/40 shadow-xl ring-2 ring-white/60 hover:bg-[#1a2466]";
    }
    if (variant === "outline") {
      return "bg-white/95 text-[#0D133D] border border-slate-300 shadow-xl hover:bg-white";
    }
    return "bg-[#FFB800] text-[#0D133D] hover:bg-[#e5a600] shadow-xl ring-2 ring-white/80";
  };

  const positionClasses = {
    "bottom-left": "items-end justify-start pb-14 sm:pb-16",
    "bottom-center": "items-end justify-center pb-14 sm:pb-16 text-center",
    "bottom-right": "items-end justify-end pb-14 sm:pb-16 text-right",
    "center-left": "items-center justify-start",
  }[current.buttonPosition || "bottom-left"];

  return (
    <section className="relative w-full h-[215px] sm:h-[340px] md:h-[420px] lg:h-[510px] xl:h-[540px] overflow-hidden bg-slate-100 text-white">
      {/* Banner Image at original responsive heights */}
      {current.bannerLinkUrl ? (
        <Link href={current.bannerLinkUrl} className="block w-full h-full">
          <img
            src={getMediaUrl(current.imageUrl)}
            alt={current.title || displayBrand || "Hero Banner"}
            className="w-full h-full object-fill block select-none transition-all duration-700"
            draggable={false}
          />
        </Link>
      ) : (
        <img
          src={getMediaUrl(current.imageUrl)}
          alt={current.title || displayBrand || "Hero Banner"}
          className="w-full h-full object-fill block select-none transition-all duration-700"
          draggable={false}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0D133D]/70 via-[#0D133D]/30 to-transparent pointer-events-none" />

      {/* Optional Overlay Text & Buttons (only if configured on the banner) */}
      {(current.badgeText ||
        current.title ||
        current.subtitle ||
        (Array.isArray(current.buttons) && current.buttons.length > 0)) && (
        <div className={`absolute inset-0 flex pointer-events-none ${positionClasses}`}>
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col">
            <div
              className={`max-w-xl space-y-3 pointer-events-auto ${
                current.buttonPosition === "bottom-center"
                  ? "mx-auto"
                  : current.buttonPosition === "bottom-right"
                  ? "ml-auto"
                  : ""
              }`}
            >
              {current.badgeText && (
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0D133D]/80 border border-white/20 backdrop-blur-sm text-xs sm:text-sm font-semibold text-[#FFB800]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{current.badgeText}</span>
                </div>
              )}

              {current.title && (
                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight text-white drop-shadow">
                  {current.title}
                </h1>
              )}

              {current.subtitle && (
                <p className="text-xs sm:text-base text-slate-100 max-w-xl leading-relaxed drop-shadow">
                  {current.subtitle}
                </p>
              )}

              {/* Dynamic Action Buttons */}
              {Array.isArray(current.buttons) && current.buttons.length > 0 && (
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {current.buttons.map((btn, idx) => {
                    const isExternal =
                      btn.openInNewTab ||
                      btn.url.startsWith("http://") ||
                      btn.url.startsWith("https://");

                    if (isExternal) {
                      return (
                        <a
                          key={idx}
                          href={btn.url}
                          target={btn.openInNewTab ? "_blank" : "_self"}
                          rel={
                            btn.openInNewTab ? "noopener noreferrer" : undefined
                          }
                          onClick={(e) => handleButtonClick(e, btn)}
                          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition ${getButtonClasses(
                            btn.variant
                          )}`}
                        >
                          {btn.variant === "outline" && (
                            <Play className="w-4 h-4 fill-current" />
                          )}
                          <span>{btn.label}</span>
                          {btn.variant !== "outline" && (
                            <ArrowRight className="w-4 h-4" />
                          )}
                        </a>
                      );
                    }

                    return (
                      <Link
                        key={idx}
                        href={btn.url}
                        onClick={(e) => handleButtonClick(e, btn)}
                        className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition ${getButtonClasses(
                          btn.variant
                        )}`}
                      >
                        {btn.variant === "outline" && (
                          <Play className="w-4 h-4 fill-current" />
                        )}
                        <span>{btn.label}</span>
                        {btn.variant !== "outline" && (
                          <ArrowRight className="w-4 h-4" />
                        )}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Slider Controls */}
      {totalSlides > 1 && (
        <div className="absolute bottom-3 left-0 right-0 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-2 pointer-events-auto">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === activeSlide
                    ? "w-8 bg-[#FFB800]"
                    : "w-2 bg-white/60 hover:bg-white"
                }`}
              />
            ))}
          </div>
          <div className="flex items-center gap-2 pointer-events-auto">
            <button
              onClick={prevSlide}
              aria-label="Previous slide"
              className="p-2 rounded-full bg-[#0D133D]/60 hover:bg-[#0D133D]/80 border border-white/20 text-white transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Next slide"
              className="p-2 rounded-full bg-[#0D133D]/60 hover:bg-[#0D133D]/80 border border-white/20 text-white transition cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
