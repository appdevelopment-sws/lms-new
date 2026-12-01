"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Rocket } from "lucide-react";

const CAREER_NODES = [
  "Resume Engineering",
  "Mock Technical Interviews",
  "GitHub & Live Portfolio",
  "Weekend Hackathons",
  "1:1 Mentor Reviews",
  "Soft Skills & Communication",
  "350+ Hiring Partner Drives",
];

export default function CareerEngineSection({ displayBrand }) {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
              Land Your Dream Role with Structured Placement Prep
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Every cohort at {displayBrand} integrates dedicated career readiness — from portfolio engineering to mock interviews and direct hiring drives.
            </p>
            <Link
              href="/career"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0745F2] hover:bg-[#0535C4] text-white text-sm font-bold shadow-md shadow-blue-600/20 transition-all"
            >
              <span>Explore Career Cell</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Right Hub-and-Spoke Diagram */}
          <div className="lg:col-span-7 relative">
            <div className="rounded-3xl bg-[#F8FAFC] border border-slate-200/80 p-6 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-8 relative">
              {/* Central Glowing Hub */}
              <div className="relative shrink-0 flex items-center justify-center">
                <div className="w-36 h-36 rounded-full bg-blue-100/80 flex items-center justify-center animate-pulse" />
                <div className="absolute w-24 h-24 rounded-full bg-gradient-to-br from-[#0745F2] to-[#021982] text-white shadow-xl flex flex-col items-center justify-center text-center p-2">
                  <Rocket className="w-6 h-6 mb-1" />
                  <span className="text-[10px] font-extrabold uppercase tracking-wider leading-tight">
                    Career Engine
                  </span>
                </div>
              </div>

              {/* Connected Pill Nodes */}
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                {CAREER_NODES.map((node, idx) => (
                  <div
                    key={node}
                    className={`px-4 py-3 rounded-xl bg-white border border-slate-200/90 shadow-sm text-xs sm:text-sm font-bold text-[#0F172A] flex items-center gap-2.5 hover:border-blue-300 hover:shadow-md transition-all ${
                      idx === CAREER_NODES.length - 1 ? "sm:col-span-2" : ""
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full bg-[#0745F2] shrink-0" />
                    <span>{node}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
