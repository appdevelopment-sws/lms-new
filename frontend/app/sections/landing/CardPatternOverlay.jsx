"use client";

import React from "react";

const ACCENT_STYLES = {
  blue: {
    dot: "rgba(7, 69, 242, 0.22)",
    grid: "rgba(7, 69, 242, 0.075)",
    diag: "rgba(7, 69, 242, 0.045)",
    ring: "text-[#0745F2]/[0.16]",
    glowA: "bg-[#0745F2]/[0.12]",
    glowB: "bg-[#38BDF8]/[0.16]",
  },
  amber: {
    dot: "rgba(217, 119, 6, 0.22)",
    grid: "rgba(217, 119, 6, 0.075)",
    diag: "rgba(217, 119, 6, 0.045)",
    ring: "text-amber-600/[0.18]",
    glowA: "bg-amber-400/[0.15]",
    glowB: "bg-[#FFB800]/[0.14]",
  },
  emerald: {
    dot: "rgba(5, 150, 105, 0.22)",
    grid: "rgba(5, 150, 105, 0.075)",
    diag: "rgba(5, 150, 105, 0.045)",
    ring: "text-emerald-600/[0.18]",
    glowA: "bg-emerald-400/[0.14]",
    glowB: "bg-teal-300/[0.14]",
  },
  indigo: {
    dot: "rgba(79, 70, 229, 0.22)",
    grid: "rgba(79, 70, 229, 0.075)",
    diag: "rgba(79, 70, 229, 0.045)",
    ring: "text-indigo-600/[0.18]",
    glowA: "bg-indigo-500/[0.13]",
    glowB: "bg-blue-400/[0.14]",
  },
  rose: {
    dot: "rgba(225, 29, 72, 0.22)",
    grid: "rgba(225, 29, 72, 0.075)",
    diag: "rgba(225, 29, 72, 0.045)",
    ring: "text-rose-600/[0.18]",
    glowA: "bg-rose-400/[0.14]",
    glowB: "bg-orange-300/[0.12]",
  },
};

/**
 * Reusable decorative architectural pattern overlay for light showcase and tile cards.
 */
export default function CardPatternOverlay({
  variant = "tile",
  accent = "blue",
  showTopBar = true,
}) {
  const palette = ACCENT_STYLES[accent] || ACCENT_STYLES.blue;
  const isShowcase = variant === "showcase";

  return (
    <>
      {showTopBar && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0745F2] via-[#38BDF8] to-[#FFB800]"
        />
      )}

      {/* Architectural Grid Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(to right, ${palette.grid} 1px, transparent 1px), linear-gradient(to bottom, ${palette.grid} 1px, transparent 1px)`,
          backgroundSize: isShowcase ? "32px 32px" : "22px 22px",
          maskImage: isShowcase
            ? "radial-gradient(ellipse 85% 85% at 85% 15%, black 35%, transparent 95%)"
            : "radial-gradient(ellipse 95% 95% at 85% 10%, black 40%, transparent 100%)",
        }}
      />

      {/* Crisp Dot-Matrix Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(${palette.dot} 1.35px, transparent 1.35px)`,
          backgroundSize: isShowcase ? "18px 18px" : "14px 14px",
          maskImage: isShowcase
            ? "radial-gradient(ellipse 75% 75% at 90% 20%, black 35%, transparent 90%)"
            : "linear-gradient(to bottom left, black 15%, transparent 82%)",
        }}
      />

      {/* Subtle Diagonal Hatch Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `repeating-linear-gradient(-45deg, ${palette.diag} 0px, ${palette.diag} 1px, transparent 1px, transparent 12px)`,
          maskImage: "linear-gradient(to top right, transparent 45%, black 100%)",
        }}
      />

      {/* Ambient Corner Glows */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute rounded-full blur-2xl ${palette.glowA} ${
          isShowcase ? "-top-20 -right-20 w-72 h-72" : "-top-10 -right-10 w-36 h-36"
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute rounded-full blur-2xl ${palette.glowB} ${
          isShowcase ? "-bottom-20 right-1/4 w-64 h-64" : "-bottom-10 -left-10 w-28 h-28"
        }`}
      />

      {/* Top-Right Geometric Concentric Rings */}
      <svg
        aria-hidden="true"
        viewBox="0 0 240 240"
        className={`pointer-events-none absolute ${palette.ring} ${
          isShowcase
            ? "-top-10 -right-10 w-60 h-60"
            : "-top-8 -right-8 w-36 h-36"
        }`}
        fill="none"
      >
        <circle
          cx="120"
          cy="120"
          r="108"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />
        <circle cx="120" cy="120" r="78" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="120" cy="120" r="48" stroke="currentColor" strokeWidth="1.25" />
      </svg>
    </>
  );
}
