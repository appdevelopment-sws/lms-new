"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Star, Clock, ArrowRight } from "lucide-react";

const CAREER_TRACKS = [
  {
    id: "data",
    label: "Data Analytics",
    title: "Data Analytics & BI",
    tools: ["Python", "SQL", "Power BI", "Excel", "Tableau", "GenAI"],
    salary: "₹6–14 LPA",
    openings: "42,000+",
    summary:
      "Turn raw datasets into executive insights using SQL pipelines, Python notebooks, and interactive Power BI dashboards.",
    courses: [
      {
        title: "Data Analytics Mentorship",
        duration: "24 Weeks",
        rating: "4.9",
        image: "/images/pythonds.png",
        accent: "from-blue-100 to-indigo-50",
      },
      {
        title: "Business Intelligence & GenAI",
        duration: "16 Weeks",
        rating: "4.8",
        image: "/images/instructor.png",
        accent: "from-amber-100 to-orange-50",
      },
    ],
  },
  {
    id: "marketing",
    label: "Digital Marketing",
    title: "Digital Growth & Performance",
    tools: ["SEO", "Google Ads", "Meta Ads", "GA4", "HubSpot", "AI Copy"],
    salary: "₹5–12 LPA",
    openings: "38,000+",
    summary:
      "Plan, launch, and optimize full-funnel growth campaigns with real ad budgets, attribution tracking, and AI automation.",
    courses: [
      {
        title: "AI Digital Marketing Cohort",
        duration: "20 Weeks",
        rating: "4.9",
        image: "/images/digmar.jpg",
        accent: "from-pink-100 to-rose-50",
      },
      {
        title: "Performance Ads & SEO Lab",
        duration: "12 Weeks",
        rating: "4.8",
        image: "/images/workshops.png",
        accent: "from-emerald-100 to-teal-50",
      },
    ],
  },
  {
    id: "fullstack",
    label: "Web Development",
    title: "Full Stack & AI Engineering",
    tools: ["React", "Next.js", "Node.js", "PostgreSQL", "Docker", "APIs"],
    salary: "₹7–18 LPA",
    openings: "65,000+",
    summary:
      "Architect scalable web applications, REST/GraphQL backends, and AI-powered features from scratch to cloud deployment.",
    courses: [
      {
        title: "Full Stack MERN + Next.js",
        duration: "28 Weeks",
        rating: "4.9",
        image: "/images/coding.jpg",
        accent: "from-sky-100 to-blue-50",
      },
      {
        title: "Backend & Cloud Architecture",
        duration: "18 Weeks",
        rating: "4.8",
        image: "/images/modernLab.png",
        accent: "from-violet-100 to-purple-50",
      },
    ],
  },
  {
    id: "cyber",
    label: "Cyber Security",
    title: "Cyber Security & Defense",
    tools: ["Linux", "Nmap", "Burp Suite", "SIEM", "VAPT", "Cloud Sec"],
    salary: "₹6–16 LPA",
    openings: "29,000+",
    summary:
      "Master ethical hacking, network defense, and web application penetration testing inside guided virtual security labs.",
    courses: [
      {
        title: "Ethical Hacking & VAPT",
        duration: "24 Weeks",
        rating: "4.9",
        image: "/images/featuredev.png",
        accent: "from-emerald-100 to-cyan-50",
      },
      {
        title: "SOC Analyst & Network Defense",
        duration: "16 Weeks",
        rating: "4.8",
        image: "/images/class.png",
        accent: "from-slate-200 to-blue-50",
      },
    ],
  },
];

export default function CareerTrackExplorerSection({ onApplyClick }) {
  const [activeId, setActiveId] = useState(CAREER_TRACKS[0].id);
  const active =
    CAREER_TRACKS.find((t) => t.id === activeId) || CAREER_TRACKS[0];

  return (
    <section className="py-20 bg-[#F8FAFC] border-y border-slate-200/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Choose Your Career Track
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Compare tools, market demand, and specialized cohorts side by side.
          </p>
        </div>

        {/* Single-Row Scrollable Tabs */}
        <div
          role="tablist"
          aria-label="Career track explorer"
          className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 mb-8 no-scrollbar"
        >
          {CAREER_TRACKS.map((track) => {
            const selected = track.id === activeId;
            return (
              <button
                key={track.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(track.id)}
                className={`shrink-0 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap border ${
                  selected
                    ? "bg-[#0745F2] text-white border-[#0745F2] shadow-md"
                    : "bg-white text-slate-700 border-slate-200 hover:border-blue-300"
                }`}
              >
                {track.label}
              </button>
            );
          })}
        </div>

        {/* White Explorer Panel */}
        <div
          role="tabpanel"
          className="bg-white rounded-3xl border border-slate-200/90 shadow-lg p-5 sm:p-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Info & Tools */}
            <div className="lg:col-span-5 space-y-5">
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#0F172A]">
                {active.title}
              </h3>

              {/* Tool Pills */}
              <div className="flex flex-wrap gap-2">
                {active.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1 rounded-full bg-blue-50 text-[#0745F2] text-xs font-bold border border-blue-100"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              {/* 2 Stat Boxes */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200/80">
                  <p className="text-[11px] font-semibold text-slate-500">Avg. Package</p>
                  <p className="font-[family-name:var(--font-display)] text-lg font-extrabold text-[#0F172A] mt-0.5">
                    {active.salary}
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200/80">
                  <p className="text-[11px] font-semibold text-slate-500">Active Openings</p>
                  <p className="font-[family-name:var(--font-display)] text-lg font-extrabold text-[#10B981] mt-0.5">
                    {active.openings}
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {active.summary}
              </p>
            </div>

            {/* Right 2 Side-by-Side Course Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {active.courses.map((course) => (
                <div
                  key={course.title}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
                >
                  <div
                    className={`h-36 bg-gradient-to-br ${course.accent} p-4 flex items-center justify-center overflow-hidden`}
                  >
                    <img
                      src={course.image}
                      alt={course.title}
                      className="h-28 w-28 rounded-2xl object-cover shadow-md border-2 border-white"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "/images/coding.jpg";
                      }}
                    />
                  </div>

                  <div className="p-4 flex-1 flex flex-col">
                    <h4 className="font-[family-name:var(--font-display)] font-bold text-base text-[#0F172A] leading-snug">
                      {course.title}
                    </h4>

                    <div className="flex items-center justify-between text-xs text-slate-500 mt-3 pb-3 border-b border-slate-100">
                      <span className="inline-flex items-center gap-1 font-medium">
                        <Clock className="w-3.5 h-3.5 text-[#0745F2]" />
                        {course.duration}
                      </span>
                      <span className="inline-flex items-center gap-1 font-bold text-[#0F172A]">
                        <Star className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]" />
                        {course.rating}
                      </span>
                    </div>

                    <div className="mt-auto pt-3 grid grid-cols-2 gap-2">
                      <Link
                        href="/courses"
                        className="text-center py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-bold text-[#0F172A]"
                      >
                        Syllabus
                      </Link>
                      <button
                        type="button"
                        onClick={() => onApplyClick?.(course.title)}
                        className="inline-flex items-center justify-center gap-1 py-2 rounded-lg bg-[#0745F2] hover:bg-[#0535C4] text-white text-xs font-bold"
                      >
                        <span>Apply</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
