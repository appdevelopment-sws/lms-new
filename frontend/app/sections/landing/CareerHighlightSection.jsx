"use client";

import React from "react";
import { Users, BookOpenCheck, Video, Sparkles } from "lucide-react";

const HERO_AVATARS = [
  {
    src: "/images/instructor.png",
    alt: "Mentor 1",
    pos: "top-2 left-[24%] w-20 h-20 sm:w-24 sm:h-24",
  },
  {
    src: "/images/team.png",
    alt: "Mentor 2",
    pos: "top-0 left-[54%] w-16 h-16 sm:w-20 sm:h-20",
  },
  {
    src: "/images/stsuccess.png",
    alt: "Mentor 3",
    pos: "top-14 right-2 sm:right-6 w-20 h-20 sm:w-22 sm:h-22",
  },
  {
    src: "/images/workshops.png",
    alt: "Learner 1",
    pos: "top-[38%] left-[34%] w-20 h-20 sm:w-24 sm:h-24 ring-4 ring-white/25",
  },
  {
    src: "/images/pic4.jpg",
    alt: "Learner 2",
    pos: "top-[42%] left-[60%] w-16 h-16 sm:w-20 sm:h-20",
  },
  {
    src: "/images/pic5.jpg",
    alt: "Learner 3",
    pos: "bottom-12 left-[14%] w-16 h-16 sm:w-20 sm:h-20",
  },
  {
    src: "/images/blog2.png",
    alt: "Learner 4",
    pos: "bottom-2 left-[44%] w-24 h-24 sm:w-28 sm:h-28 ring-4 ring-[#FFB800]/40",
  },
  {
    src: "/images/blog3.png",
    alt: "Learner 5",
    pos: "bottom-20 right-4 w-16 h-16 sm:w-20 sm:h-20",
  },
];

const SKILL_PILLS = [
  { label: "Python", pos: "top-[36%] left-2 sm:left-4" },
  { label: "Full Stack Development", pos: "top-[32%] right-0 sm:right-2" },
  { label: "Performance Marketing", pos: "bottom-[16%] left-0 sm:left-2" },
  { label: "Data Analytics", pos: "bottom-2 right-4 sm:right-8" },
];

export default function CareerHighlightSection({ displayBrand, onRequestCallback }) {
  return (
    <section className="relative py-20 overflow-hidden bg-gradient-to-br from-[#021982] via-[#063DE0] to-[#03219C] text-white">
      {/* Subtle Blueprint Grid Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:44px_44px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-28 w-[480px] h-[480px] rounded-full bg-[#38BDF8]/20 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-5xl lg:text-[46px] font-extrabold tracking-tight leading-[1.14]">
              Don&apos;t Just Learn Skills,{" "}
              <span className="text-[#FFE066]">Get Career-Ready</span>, Get Hired
            </h2>

            <p className="text-sm sm:text-base text-blue-100 leading-relaxed max-w-lg">
              Outcome-focused mentorship cohorts in Tech, Data, AI &amp; Digital Growth at{" "}
              <span className="font-semibold text-white">{displayBrand}</span> — built and taught by industry practitioners.
            </p>

            {/* 3 Circular-Icon Stat Badges */}
            <div className="grid grid-cols-3 gap-3 sm:gap-5 pt-2 max-w-lg">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full bg-white text-[#063DE0] flex items-center justify-center shrink-0 shadow-md">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-[family-name:var(--font-display)] font-extrabold text-base sm:text-lg leading-none">
                    25K+
                  </p>
                  <p className="text-[11px] text-blue-100 mt-1 leading-tight">
                    Learners Mentored
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full bg-white text-[#063DE0] flex items-center justify-center shrink-0 shadow-md">
                  <BookOpenCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-[family-name:var(--font-display)] font-extrabold text-base sm:text-lg leading-none">
                    650+
                  </p>
                  <p className="text-[11px] text-blue-100 mt-1 leading-tight">
                    Cohorts Delivered
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full bg-white text-[#063DE0] flex items-center justify-center shrink-0 shadow-md">
                  <Video className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-[family-name:var(--font-display)] font-extrabold text-base sm:text-lg leading-none">
                    45+
                  </p>
                  <p className="text-[11px] text-blue-100 mt-1 leading-tight">
                    Industry Mentors
                  </p>
                </div>
              </div>
            </div>

            {/* Dual CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#mentorship-programs"
                className="px-6 py-3 rounded-xl bg-[#1D6BFF] hover:bg-[#3B82F6] border border-white/25 text-white font-bold text-sm shadow-lg shadow-blue-950/30 transition-all"
              >
                Explore Programs
              </a>

              <button
                type="button"
                onClick={onRequestCallback}
                className="px-6 py-3 rounded-xl bg-white hover:bg-blue-50 text-[#0F172A] font-bold text-sm shadow-lg transition-all"
              >
                Request A Callback
              </button>
            </div>
          </div>

          {/* Right Column: Orbital Cluster of Circular Portraits + Skill Pills */}
          <div className="lg:col-span-6 relative h-[360px] sm:h-[420px] select-none">
            <div
              aria-hidden="true"
              className="absolute inset-8 rounded-full border border-dashed border-white/20"
            />
            <div
              aria-hidden="true"
              className="absolute inset-20 rounded-full border border-white/15"
            />

            <Sparkles
              aria-hidden="true"
              className="w-6 h-6 text-white/60 absolute top-10 left-[46%]"
            />
            <Sparkles
              aria-hidden="true"
              className="w-7 h-7 text-[#FFE066]/80 absolute bottom-16 right-[16%]"
            />

            {HERO_AVATARS.map((avatar, idx) => (
              <div
                key={idx}
                data-gsap-float
                className={`absolute rounded-full overflow-hidden border-[3px] border-white shadow-xl bg-slate-800 ${avatar.pos}`}
              >
                <img
                  src={avatar.src}
                  alt={avatar.alt}
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/images/instructor.png";
                  }}
                />
              </div>
            ))}

            {SKILL_PILLS.map((pill) => (
              <div
                key={pill.label}
                data-gsap-float
                className={`absolute z-10 px-3.5 py-2 rounded-xl bg-white text-[#0F172A] text-xs font-bold shadow-xl border border-slate-100 whitespace-nowrap ${pill.pos}`}
              >
                {pill.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
