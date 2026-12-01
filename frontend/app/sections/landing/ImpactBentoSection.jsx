"use client";

import React from "react";
import { Briefcase, Award, Users, ArrowRight, Sparkles } from "lucide-react";

const COMMUNITY_FACES = [
  "/images/instructor.png",
  "/images/team.png",
  "/images/stsuccess.png",
  "/images/pic4.jpg",
  "/images/pic5.jpg",
];

export default function ImpactBentoSection({ displayBrand, onBookDemo }) {
  return (
    <section className="pb-10 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Our Impact in Numbers
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Consistent outcomes built through live mentorship, practical labs, and dedicated career support.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left Column (Blue Hero Card + 2 Colored Cards) */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="rounded-3xl bg-gradient-to-br from-[#0745F2] to-[#1D4ED8] text-white p-7 shadow-lg flex flex-col justify-between min-h-[180px]">
              <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
                <Briefcase className="w-5 h-5" />
              </div>
              <div className="mt-4">
                <p
                  data-count-to="350"
                  data-count-suffix="+"
                  className="font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight"
                >
                  350+
                </p>
                <p className="text-sm text-blue-100 font-medium mt-1">
                  Hiring Partners &amp; Active Placement Drives
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div className="rounded-3xl bg-gradient-to-br from-[#F97316] to-[#EA580C] text-white p-6 shadow-md">
                <Award className="w-6 h-6 mb-3 opacity-90" />
                <p
                  data-count-to="94"
                  data-count-suffix="%"
                  className="font-[family-name:var(--font-display)] text-3xl font-extrabold"
                >
                  94%
                </p>
                <p className="text-xs text-orange-100 font-medium mt-1">
                  Cohort Completion &amp; Career Readiness
                </p>
              </div>

              <div className="rounded-3xl bg-gradient-to-br from-[#F43F5E] to-[#E11D48] text-white p-6 shadow-md">
                <Users className="w-6 h-6 mb-3 opacity-90" />
                <p className="font-[family-name:var(--font-display)] text-3xl font-extrabold">
                  1:15
                </p>
                <p className="text-xs text-rose-100 font-medium mt-1">
                  Mentor-to-Learner Pod Ratio
                </p>
              </div>
            </div>
          </div>

          {/* Right Column (Community Showcase Card) */}
          <div className="lg:col-span-7 rounded-3xl bg-[#F8FAFC] border border-slate-200/90 p-7 sm:p-9 shadow-sm flex flex-col justify-between">
            {/* Overlapping Hex/Circle Faces */}
            <div className="flex items-center justify-center sm:justify-start -space-x-3 mb-6">
              {COMMUNITY_FACES.map((src, idx) => (
                <div
                  key={idx}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-[3px] border-white shadow-md bg-slate-200 rotate-1 even:-rotate-2"
                >
                  <img
                    src={src}
                    alt={`Learner ${idx + 1}`}
                    className="w-full h-full object-cover object-top"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/images/instructor.png";
                    }}
                  />
                </div>
              ))}
            </div>

            <div className="text-center sm:text-left">
              <p
                data-count-to="1.2"
                data-count-suffix="M+"
                data-count-decimals="1"
                className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight"
              >
                1.2M+
              </p>
              <p className="text-sm sm:text-base font-bold text-slate-800 mt-1">
                Hands-On Learning Hours Across {displayBrand}
              </p>
              <p className="text-xs sm:text-sm text-slate-500 mt-2 max-w-lg leading-relaxed">
                A thriving community of learners building real projects, participating in hackathons, and cracking technical interviews together.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Golden/Amber Callout Banner */}
        <div className="mt-6 rounded-2xl bg-gradient-to-r from-[#FEF08A] via-[#FDE047] to-[#FACC15] p-5 sm:p-6 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm border border-amber-300/70">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#0F172A] text-[#FACC15] flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <p className="font-[family-name:var(--font-display)] font-extrabold text-base sm:text-lg text-[#0F172A]">
                Unsure which career track fits you best?
              </p>
              <p className="text-xs text-slate-800 font-medium">
                Talk to an academic counselor and get a personalized skill roadmap.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6 shrink-0">
            <div className="hidden sm:flex items-center gap-5 text-[#0F172A]">
              <div>
                <p className="font-extrabold text-base leading-none">45+</p>
                <p className="text-[11px] font-semibold opacity-80">Mentors</p>
              </div>
              <div>
                <p className="font-extrabold text-base leading-none">25K+</p>
                <p className="text-[11px] font-semibold opacity-80">Learners</p>
              </div>
              <div>
                <p className="font-extrabold text-base leading-none">100%</p>
                <p className="text-[11px] font-semibold opacity-80">Practical</p>
              </div>
            </div>

            <button
              type="button"
              onClick={onBookDemo}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0745F2] hover:bg-[#0535C4] text-white text-xs sm:text-sm font-bold shadow-md transition-all"
            >
              <span>Book Free Demo</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
