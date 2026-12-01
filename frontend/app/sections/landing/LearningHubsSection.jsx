"use client";

import React from "react";
import Link from "next/link";
import { MapPin, ArrowRight, Sparkles } from "lucide-react";

const HUBS = [
  {
    name: "Patna Flagship Center",
    tag: "Smart Labs & Mentors",
    image: "/images/modernLab.png",
    offset: "md:translate-y-0",
  },
  {
    name: "Hybrid Innovation Hub",
    tag: "Workshops & Hackathons",
    image: "/images/class.png",
    offset: "md:translate-y-6",
  },
  {
    name: "Live Online Studio",
    tag: "Interactive Cohorts",
    image: "/images/coding.jpg",
    offset: "md:translate-y-0",
  },
];

export default function LearningHubsSection({ displayBrand, onBookVisit }) {
  return (
    <section className="relative py-20 bg-gradient-to-br from-[#021982] via-[#0428AE] to-[#021B8A] text-white overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:40px_40px]"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-extrabold tracking-tight">
            Our Learning Hubs
          </h2>
          <p className="text-sm sm:text-base text-blue-100 mt-2">
            Learn online from anywhere or collaborate in person at our tech-enabled training centers.
          </p>
        </div>

        {/* 3 Floating White Hub Cards connected by subtle arc */}
        <div className="relative mb-14">
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-1/2 left-12 right-12 h-px border-t-2 border-dashed border-white/25 -z-0"
          />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {HUBS.map((hub) => (
              <div
                key={hub.name}
                className={`bg-white text-[#0F172A] rounded-2xl p-3 shadow-2xl border border-white/80 flex items-center gap-3.5 ${hub.offset}`}
              >
                <img
                  src={hub.image}
                  alt={hub.name}
                  className="w-16 h-16 rounded-xl object-cover shrink-0"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/images/modernLab.png";
                  }}
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-1 text-[#0745F2] text-[11px] font-bold">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{hub.tag}</span>
                  </div>
                  <p className="font-[family-name:var(--font-display)] font-extrabold text-sm mt-0.5 truncate">
                    {hub.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Feature Highlight Card */}
        <div className="bg-white text-[#0F172A] rounded-3xl p-5 sm:p-8 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#0745F2] text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              Hybrid &amp; Offline Experience
            </span>
            <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-extrabold leading-tight">
              Experience Collaborative Labs at {displayBrand}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Work alongside peers in dedicated computer labs, attend weekend hackathons, and get real-time guidance from resident mentors.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onBookVisit}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0745F2] hover:bg-[#0535C4] text-white text-xs sm:text-sm font-bold shadow-md transition-all"
              >
                <span>Book Center Visit</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                href="/gallery"
                className="px-5 py-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs sm:text-sm font-bold text-[#0F172A]"
              >
                Tour Campus Labs
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden aspect-[16/10] bg-slate-100 shadow-md">
              <img
                src="/images/workshops.png"
                alt={`${displayBrand} Hybrid Learning Center`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/images/class.png";
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
