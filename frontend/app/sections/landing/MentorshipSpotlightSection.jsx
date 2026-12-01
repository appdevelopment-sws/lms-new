"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Clock,
  Layers,
  Users,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Star,
  BarChart3,
  Megaphone,
  Code2,
  ShieldCheck,
  Palette,
} from "lucide-react";

const MENTORSHIP_TRACKS = [
  {
    id: "data-analytics",
    tab: "Data Analytics",
    icon: BarChart3,
    badge: "Job-Ready Cohort",
    rating: "4.9",
    reviews: "1.4K+ Reviews",
    title: "Data Analytics Mentorship Program",
    description:
      "Master Python, SQL, Power BI, and Excel through live mentor-led sessions and real enterprise datasets.",
    duration: "24 Weeks",
    projects: "12+ Case Studies",
    format: "Live + Recorded",
    image: "/images/instructor.png",
    accentBg: "from-[#021982] via-[#0745F2] to-[#0EA5E9]",
    skills: ["Python", "SQL", "Power BI", "Statistics"],
    outcomes: [
      "1:15 small-batch live mentor doubt clinics",
      "Real executive dashboards & SQL pipelines",
      "Mock interviews & hiring partner referrals",
    ],
  },
  {
    id: "digital-marketing",
    tab: "Digital Marketing",
    icon: Megaphone,
    badge: "AI-Integrated",
    rating: "4.9",
    reviews: "1.1K+ Reviews",
    title: "AI-Powered Digital Marketing Cohort",
    description:
      "Execute live SEO audits, Meta & Google Ads campaigns, performance funnels, and AI content workflows.",
    duration: "20 Weeks",
    projects: "8+ Live Campaigns",
    format: "Live Agency Labs",
    image: "/images/workshops.png",
    accentBg: "from-[#1E1B4B] via-[#4338CA] to-[#0745F2]",
    skills: ["SEO", "Meta Ads", "Google Ads", "GA4"],
    outcomes: [
      "Hands-on campaign execution with real budgets",
      "AI-assisted copy, creatives & funnel automation",
      "Agency portfolio review & placement prep",
    ],
  },
  {
    id: "web-dev",
    tab: "Web Development",
    icon: Code2,
    badge: "Flagship Cohort",
    rating: "4.9",
    reviews: "2.1K+ Reviews",
    title: "Full Stack Web & AI Engineering",
    description:
      "Build production-grade applications with React, Next.js, Node.js, PostgreSQL, and modern cloud deployment.",
    duration: "28 Weeks",
    projects: "6+ Production Apps",
    format: "Live Code Reviews",
    image: "/images/coding.jpg",
    accentBg: "from-[#0B1120] via-[#1D4ED8] to-[#0284C7]",
    skills: ["React", "Next.js", "Node.js", "PostgreSQL"],
    outcomes: [
      "Weekly PR & architecture reviews by senior devs",
      "System design, DSA & cloud deployment labs",
      "GitHub portfolio + mock technical interviews",
    ],
  },
  {
    id: "cyber-security",
    tab: "Cyber Security",
    icon: ShieldCheck,
    badge: "Hands-On Labs",
    rating: "4.8",
    reviews: "850+ Reviews",
    title: "Cyber Security & Ethical Hacking",
    description:
      "Learn network defense, vulnerability assessment, penetration testing, and cloud security fundamentals.",
    duration: "24 Weeks",
    projects: "15+ Lab Ranges",
    format: "Live Virtual Labs",
    image: "/images/modernLab.png",
    accentBg: "from-[#064E3B] via-[#047857] to-[#0745F2]",
    skills: ["VAPT", "Linux", "Network Sec", "SIEM"],
    outcomes: [
      "Guided capture-the-flag & penetration labs",
      "OWASP Top 10 & SOC incident response drills",
      "Security audit reporting & career mentorship",
    ],
  },
  {
    id: "ui-ux",
    tab: "UI/UX Design",
    icon: Palette,
    badge: "Portfolio Track",
    rating: "4.9",
    reviews: "780+ Reviews",
    title: "Product & UI/UX Design Mentorship",
    description:
      "Go from user research and wireframing in Figma to design systems, prototyping, and usability testing.",
    duration: "16 Weeks",
    projects: "5+ Design Systems",
    format: "Live Design Critiques",
    image: "/images/uiux.jpg",
    accentBg: "from-[#312E81] via-[#6D28D9] to-[#0745F2]",
    skills: ["Figma", "Design Systems", "Prototyping", "UX Research"],
    outcomes: [
      "End-to-end product case studies for Behance/Dribbble",
      "Live design critiques with senior product designers",
      "Interactive prototyping & developer handoff labs",
    ],
  },
];

export default function MentorshipSpotlightSection({ onRequestCallback }) {
  const [activeId, setActiveId] = useState(MENTORSHIP_TRACKS[0].id);
  const active =
    MENTORSHIP_TRACKS.find((t) => t.id === activeId) || MENTORSHIP_TRACKS[0];

  return (
    <section
      id="mentorship-programs"
      className="relative py-20 bg-[#F8FAFC] overflow-hidden scroll-mt-20"
    >
      {/* Subtle Geometric Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:28px_28px] opacity-45"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0745F2] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Cohort Spotlight
          </span>
          <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Mentorship Programs
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2.5">
            Pick a structured cohort, build portfolio-ready projects, and unlock career opportunities.
          </p>
        </div>

        {/* Single-Row Scrollable Tabs with Icons */}
        <div
          role="tablist"
          aria-label="Mentorship program categories"
          className="flex items-center justify-start sm:justify-center gap-2.5 overflow-x-auto pb-3 mb-8 no-scrollbar"
        >
          {MENTORSHIP_TRACKS.map((track) => {
            const selected = track.id === activeId;
            const TabIcon = track.icon;
            return (
              <button
                key={track.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(track.id)}
                className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap border ${
                  selected
                    ? "bg-[#0745F2] text-white border-[#0745F2] shadow-lg shadow-blue-600/25"
                    : "bg-white text-slate-700 border-slate-200 hover:border-blue-300 hover:text-[#0745F2] shadow-sm"
                }`}
              >
                <TabIcon className="w-4 h-4 shrink-0" />
                <span>{track.tab}</span>
              </button>
            );
          })}
        </div>

        {/* Featured Horizontal Spotlight Card */}
        <div
          role="tabpanel"
          className="bg-white rounded-3xl border border-slate-200/90 shadow-[0_24px_64px_-16px_rgba(15,23,42,0.12)] p-4 sm:p-6 lg:p-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Rich Cohort Visual Card */}
            <div
              className={`lg:col-span-5 relative rounded-2xl bg-gradient-to-br ${active.accentBg} p-5 min-h-[300px] sm:min-h-[340px] flex flex-col justify-between overflow-hidden text-white`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:28px_28px]"
              />

              {/* Top Badges inside Visual */}
              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[11px] font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                  Live Cohort
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white text-[#0F172A] text-[11px] font-extrabold shadow-sm">
                  <Star className="w-3 h-3 text-[#F59E0B] fill-[#F59E0B]" />
                  {active.rating} · {active.reviews}
                </span>
              </div>

              {/* Center Framed Image */}
              <div className="relative z-10 my-4 flex items-center justify-center">
                <div className="w-full h-44 sm:h-48 rounded-2xl overflow-hidden border-2 border-white/30 shadow-2xl bg-slate-900">
                  <img
                    src={active.image}
                    alt={active.title}
                    className="w-full h-full object-cover object-top"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/images/instructor.png";
                    }}
                  />
                </div>
              </div>

              {/* Bottom Skill Chips */}
              <div className="relative z-10 flex flex-wrap gap-1.5">
                {active.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-lg bg-white/95 text-[#0F172A] text-[11px] font-bold shadow-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Program Details */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-5 py-1">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#0745F2] text-xs font-bold border border-blue-100">
                    <Sparkles className="w-3.5 h-3.5" />
                    {active.badge}
                  </span>
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                    Placement Assistance Included
                  </span>
                </div>

                <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-extrabold text-[#0F172A] leading-tight">
                  {active.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {active.description}
                </p>

                {/* Outcome Checklist */}
                <ul className="space-y-2 pt-1">
                  {active.outcomes.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Metadata Pills */}
              <div className="grid grid-cols-3 gap-3 pt-3 border-t border-slate-100">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-semibold">
                    <Clock className="w-3.5 h-3.5 text-[#0745F2]" />
                    <span>Duration</span>
                  </div>
                  <p className="text-xs sm:text-sm font-extrabold text-[#0F172A] mt-1">
                    {active.duration}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-semibold">
                    <Layers className="w-3.5 h-3.5 text-[#10B981]" />
                    <span>Projects</span>
                  </div>
                  <p className="text-xs sm:text-sm font-extrabold text-[#0F172A] mt-1 truncate">
                    {active.projects}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-semibold">
                    <Users className="w-3.5 h-3.5 text-[#F59E0B]" />
                    <span>Format</span>
                  </div>
                  <p className="text-xs sm:text-sm font-extrabold text-[#0F172A] mt-1 truncate">
                    {active.format}
                  </p>
                </div>
              </div>

              {/* Dual Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0745F2] hover:bg-[#0535C4] text-white text-sm font-bold shadow-md shadow-blue-600/20 transition-all"
                >
                  <span>Explore Program</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <button
                  type="button"
                  onClick={() => onRequestCallback?.(active.title)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-slate-50 text-[#0F172A] text-sm font-bold border border-slate-200 transition-all"
                >
                  <span>Request Callback</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
