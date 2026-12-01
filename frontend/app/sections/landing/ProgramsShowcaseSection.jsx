"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Clock,
  GraduationCap,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  Users,
} from "lucide-react";

const CATEGORIES = [
  { id: "all", label: "All Programs" },
  { id: "tech", label: "Tech & AI" },
  { id: "data", label: "Data & Analytics" },
  { id: "degree", label: "Degree Tracks (BCA / BBA)" },
  { id: "prep", label: "NEET & IIT-JEE" },
];

const PROGRAMS = [
  {
    id: "fullstack-ai",
    category: "tech",
    badge: "Live Cohort",
    badgeColor: "bg-blue-50 text-[#1D4ED8] border-blue-200",
    title: "Full Stack Development with AI Engineering",
    description:
      "Master React, Next.js, Node.js, PostgreSQL, cloud deployment, and practical AI integrations through production builds.",
    duration: "6 Months",
    eligibility: "Graduates & Tech Learners",
    mode: "Live + Capstone Labs",
    image: "/images/coding.jpg",
    highlights: ["6+ Production Apps", "System Design Prep", "Mock Interviews"],
  },
  {
    id: "data-analytics",
    category: "data",
    badge: "Job-Ready Track",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    title: "Data Analytics & Business Intelligence",
    description:
      "Analyze real enterprise datasets using Python, SQL, Advanced Excel, Power BI, and automated reporting workflows.",
    duration: "5 Months",
    eligibility: "Any Graduate / Final Year",
    mode: "Live Mentor Sessions",
    image: "/images/pythonds.png",
    highlights: ["10+ Industry Datasets", "Executive Dashboards", "Portfolio Review"],
  },
  {
    id: "digital-growth",
    category: "tech",
    badge: "AI Powered",
    badgeColor: "bg-amber-50 text-amber-800 border-amber-200",
    title: "Digital Growth & Performance Marketing",
    description:
      "Build full-funnel campaigns across SEO, Meta & Google Ads, analytics attribution, and AI-assisted content systems.",
    duration: "4 Months",
    eligibility: "Students & Working Pros",
    mode: "Live Campaigns",
    image: "/images/digmar.jpg",
    highlights: ["Live Ad Budgets", "SEO Audits", "Agency Playbooks"],
  },
  {
    id: "bca-degree",
    category: "degree",
    badge: "3-Year Degree",
    badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
    title: "BCA (Bachelor of Computer Application)",
    description:
      "University-affiliated degree enriched with daily coding labs, software engineering projects, cloud basics, and campus placements.",
    duration: "3 Years",
    eligibility: "10+2 (Math / CS / Stats)",
    mode: "On-Campus + Smart Labs",
    image: "/images/featuredev.png",
    highlights: ["University Affiliated", "Dedicated IT Labs", "Campus Drives"],
  },
  {
    id: "bba-degree",
    category: "degree",
    badge: "3-Year Degree",
    badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
    title: "BBA (Bachelor of Business Administration)",
    description:
      "Comprehensive management degree covering finance, HR, marketing strategy, business analytics, and corporate leadership.",
    duration: "3 Years",
    eligibility: "10+2 Any Stream (45%+)",
    mode: "On-Campus + Case Studies",
    image: "/images/work.jpg",
    highlights: ["Corporate Internships", "HR & Finance Labs", "Placement Cell"],
  },
  {
    id: "neet-jee",
    category: "prep",
    badge: "Target Batch",
    badgeColor: "bg-rose-50 text-rose-700 border-rose-200",
    title: "Pre-Medical (NEET) & IIT-JEE Foundation",
    description:
      "Line-by-line NCERT mastery, analytical problem-solving drills, and weekly OMR/CBT diagnostics with 1:15 mentor ratio.",
    duration: "1–2 Years",
    eligibility: "Class 11th, 12th & Droppers",
    mode: "Offline + Digital Test Lab",
    image: "/images/class.png",
    highlights: ["Weekly OMR/CBT", "1:15 Doubt Clinics", "Rank Booster Series"],
  },
];

export default function ProgramsShowcaseSection({ onApplyClick }) {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredPrograms =
    activeCategory === "all"
      ? PROGRAMS
      : PROGRAMS.filter((p) => p.category === activeCategory);

  return (
    <section id="programs" className="py-20 bg-[#F8FAFC] scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#1D4ED8] text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Structured Career &amp; Degree Tracks
            </span>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              Programs Built for Measurable Outcomes
            </h2>
            <p className="text-slate-600 mt-2.5 text-sm sm:text-base leading-relaxed">
              Choose a mentor-led live cohort or an industry-integrated campus degree designed around real projects and placement readiness.
            </p>
          </div>

          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2563EB] hover:text-[#1D4ED8] shrink-0"
          >
            <span>Browse Full Catalog</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Single-Row Scrollable Accessible Tablist */}
        <div
          role="tablist"
          aria-label="Program categories"
          className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 border-b border-slate-200 no-scrollbar"
        >
          {CATEGORIES.map((cat) => {
            const selected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                id={`tab-${cat.id}`}
                aria-selected={selected}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative shrink-0 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
                  selected
                    ? "bg-[#0F172A] text-white shadow-sm"
                    : "bg-white text-slate-600 hover:text-[#0F172A] border border-slate-200/80 hover:border-slate-300"
                }`}
              >
                {cat.label}
                {selected && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 -bottom-[13px] h-[3px] rounded-full bg-[#2563EB]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Programs Grid */}
        <div
          role="tabpanel"
          aria-labelledby={`tab-${activeCategory}`}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredPrograms.map((prog) => (
            <article
              key={prog.id}
              className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300 flex flex-col"
            >
              {/* Card Image */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
                <img
                  src={prog.image}
                  alt={prog.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/images/coding.jpg";
                  }}
                />
                <div className="absolute top-3 left-3">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold border backdrop-blur-sm ${prog.badgeColor}`}
                  >
                    {prog.badge}
                  </span>
                </div>
                <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-[#0B1120]/80 backdrop-blur-md text-white text-[11px] font-semibold flex items-center gap-1">
                  <Users className="w-3 h-3 text-[#60A5FA]" />
                  <span>{prog.mode}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col">
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0F172A] leading-snug group-hover:text-[#2563EB] transition-colors">
                  {prog.title}
                </h3>

                <p className="text-sm text-slate-600 mt-2 leading-relaxed line-clamp-2">
                  {prog.description}
                </p>

                {/* Highlights */}
                <ul className="mt-4 space-y-1.5">
                  {prog.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-slate-700"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Meta & Actions */}
                <div className="mt-auto pt-5">
                  <div className="flex items-center justify-between text-xs text-slate-500 pb-4 mb-4 border-b border-slate-100">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {prog.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-medium truncate max-w-[160px]">
                      <GraduationCap className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      {prog.eligibility}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <Link
                      href="/courses"
                      className="text-center py-2.5 px-3 rounded-xl border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-xs font-bold text-[#0F172A] transition-colors"
                    >
                      View Curriculum
                    </Link>
                    <button
                      type="button"
                      onClick={() => onApplyClick?.(prog.title)}
                      className="text-center py-2.5 px-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold transition-colors shadow-sm"
                    >
                      Apply / Demo
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
