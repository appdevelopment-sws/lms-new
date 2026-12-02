"use client";

import React from "react";
import Link from "next/link";
import { getMediaUrl } from "@/app/utils/getAssetsUrl";
import {
  ArrowRight,
Sparkles,  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  Cloud,
} from "lucide-react";

const STATS = [
  { image: "/images/people Background Removed.png", value: "5000+", label: "Students Trained" },
  { image: "/images/building Background Removed.png", value: "200+", label: "Hiring Partners" },
  { image: "/images/progress Background Removed.png", value: "90%+", label: "Placement Success" },
  { image: "/images/industry Background Removed.png", value: "50+", label: "Industry Projects" },
  { image: "/images/placed Background Removed.png", value: "1000+", label: "Students Placed" },
];
const CARD_THEMES = [
  { card: "bg-slate-50 border-slate-200", chip: "bg-slate-200 text-slate-700", glow: "bg-slate-300/50" },
  { card: "bg-sky-50 border-sky-200", chip: "bg-sky-200 text-sky-800", glow: "bg-sky-300/50" },
  { card: "bg-amber-50 border-amber-200", chip: "bg-amber-200 text-amber-800", glow: "bg-amber-300/50" },
  { card: "bg-emerald-50 border-emerald-200", chip: "bg-emerald-200 text-emerald-800", glow: "bg-emerald-300/50" },
  { card: "bg-indigo-50 border-indigo-200", chip: "bg-indigo-200 text-indigo-800", glow: "bg-indigo-300/50" },
];

const FALLBACK_COURSES = [
  {
    _id: "data-analytics",
    title: "Data Analytics",
    subtitle: "Excel | SQL | Power BI | Tableau",
    bg: "bg-slate-50 border-slate-200",
  },
  {
    _id: "python-ai-ml",
    title: "Python & AI/ML",
    subtitle: "Python | ML | DL | NLP | GenAI",
    bg: "bg-sky-50/70 border-sky-200",
  },
  {
    _id: "full-stack",
    title: "Full Stack Development",
    subtitle: "HTML | CSS | JS | React | Node.js",
    bg: "bg-amber-50/70 border-amber-200",
  },
  {
    _id: "sql-databases",
    title: "SQL & Databases",
    subtitle: "SQL Server | MySQL | PostgreSQL",
    bg: "bg-emerald-50/70 border-emerald-200",
  },
  {
    _id: "cloud-data",
    title: "Cloud & Data Engineering",
    subtitle: "Azure | Databricks | dbt | ADF",
    bg: "bg-indigo-50/70 border-indigo-200",
  },
];

const WHY_CHOOSE = [
  { image: "/images/industry1 Background Removed.png", label: "Industry Relevant Training" },  { image: "/images/training Background Removed.png", label: "Expert Trainers" },

  { image: "/images/computer Background Removed.png", label: "Hands-on Practical Learning" },
  { image: "/images/certificate Background Removed.png", label: "Certification Programs" },
  { image: "/images/placement-support Background Removed.png", label: "Placement Support" },
];

export default function StatsAndCoursesSection({
  displayBrand,
  courses = [],
  onRegisterBatch,
}) {
  const displayCourses =
    Array.isArray(courses) && courses.length > 0
      ? courses.slice(0, 5)
      : FALLBACK_COURSES;

  const COURSE_THEMES = [
    {
      bg: "bg-purple-50/80 border-purple-100",
      iconBg: "text-purple-700",
      decorColor: "text-purple-300/70",
      Icon: BarChart3,
    },
    {
      bg: "bg-sky-50/80 border-sky-100",
      iconBg: "text-sky-600",
      decorColor: "text-sky-300/70",
      Icon: BrainCircuit,
    },
    {
      bg: "bg-amber-50/80 border-amber-100",
      iconBg: "text-orange-500",
      decorColor: "text-amber-300/70",
      Icon: Code2,
    },
    {
      bg: "bg-emerald-50/80 border-emerald-100",
      iconBg: "text-emerald-600",
      decorColor: "text-emerald-300/70",
      Icon: Database,
    },
    {
      bg: "bg-fuchsia-50/80 border-fuchsia-100",
      iconBg: "text-purple-600",
      decorColor: "text-fuchsia-300/70",
      Icon: Cloud,
    },
  ];

  return (
    <div className="bg-white">
      {/* Floating Stats Strip (half over banner, half below) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 sm:-mt-12 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-4 sm:p-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {STATS.map((stat, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 transition"
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 overflow-hidden">
                <img
                  src={stat.image}
                  alt={stat.label}
                  className="w-11 h-11 object-contain"
                />
              </div>
              <div>
                <div className="text-lg sm:text-xl font-extrabold text-[#0D133D] leading-none">
                  {stat.value}
                </div>
                <div className="text-xs font-medium text-slate-500 mt-1">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

          {/* ───────────── Our Popular Courses ───────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Top Rated Programs
            </span>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-[#0D133D]">
              Our Popular <span className="text-primary">Courses</span>
            </h2>
            <div className="mt-3 h-1.5 w-16 rounded-full bg-[#FFB800]" />
          </div>

          <Link
            href="/courses"
            className="group inline-flex items-center gap-2 pl-5 pr-2 py-2 rounded-full bg-[#0D133D] text-sm font-bold text-white hover:bg-primary transition self-start sm:self-auto"
          >
            <span>View All Courses</span>
            <span className="w-7 h-7 rounded-full bg-[#FFB800] text-[#0D133D] flex items-center justify-center group-hover:translate-x-0.5 transition">
              <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {displayCourses.map((course, idx) => {
            const theme = CARD_THEMES[idx % CARD_THEMES.length];
            const courseHref = course._id ? `/courses/${course._id}` : "/courses";
            const categoryIconSrc = course.category?.icon
              ? getMediaUrl(course.category.icon)
              : null;
            const categoryLabel = course.category?.name || String(idx + 1).padStart(2, "0");

            return (
              <Link
                href={courseHref}
                key={course._id || idx}
                className={`group relative overflow-hidden rounded-3xl border p-5 min-h-[200px] flex flex-col justify-between transition duration-300 hover:-translate-y-1.5 hover:shadow-xl ${theme.card}`}
              >
                {/* soft glow blob */}
                <div
                  className={`absolute -top-10 -right-10 w-32 h-32 rounded-full blur-2xl opacity-70 group-hover:scale-125 transition duration-500 ${theme.glow}`}
                />

                <div className="relative space-y-3">
                  <div>
                    {categoryIconSrc ? (
                      <img
                        src={categoryIconSrc}
                        alt={categoryLabel}
                        className="w-11 h-11 object-contain"
                      />
                    ) : (
                      <span
                        className={`inline-flex items-center justify-center text-[11px] font-black px-2.5 py-1 rounded-full ${theme.chip}`}
                      >
                        {categoryLabel}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-extrabold leading-snug text-[#0D133D] line-clamp-2">
                    {course.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-600 line-clamp-2">
                    {course.subtitle ||
                      course.shortDescription ||
                      course.category?.name ||
                      "Industry-ready curriculum with live projects"}
                  </p>
                </div>

                <div className="relative pt-6 flex items-center justify-between">
                  <span className="text-xs font-bold text-[#0D133D]">Learn More</span>
                  <span className="w-9 h-9 rounded-full bg-white border border-slate-200 text-[#0D133D] flex items-center justify-center shadow-sm group-hover:bg-[#FFB800] group-hover:border-[#FFB800] group-hover:rotate-[-45deg] transition duration-300">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ───────────── Why Choose + New Batch Banner ───────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-[#0D133D]/20 bg-gradient-to-br from-[#FFB800] to-[#ffcf4a] grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* LEFT — dark panel with a diagonal cut on its right side */}
          <div
            className="relative lg:col-span-8 bg-[#0D133D] overflow-hidden
                       lg:[clip-path:polygon(0_0,100%_0,calc(100%-72px)_100%,0_100%)]"
          >
            {/* decorative glows + dot pattern */}
            <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-primary/40 blur-3xl" />
            <div className="absolute -bottom-24 right-10 w-72 h-72 rounded-full bg-[#FFB800]/10 blur-3xl" />
            <div
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "radial-gradient(circle, #ffffff 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />

            <div className="relative p-6 sm:p-8 lg:pr-24">
              <h3 className="text-xl sm:text-3xl font-black tracking-tight text-white">
                Why Choose <span className="text-[#FFB800]">{displayBrand}</span>?
              </h3>
              <p className="text-sm text-slate-300 mt-2 max-w-md">
                Everything you need to go from learning to landing the job.
              </p>

              <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {WHY_CHOOSE.map((item, idx) => (
                  <div
                    key={idx}
                    className="group flex flex-col items-center text-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 hover:-translate-y-1 transition duration-300"
                  >
                    <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-lg group-hover:scale-110 transition duration-300">
                      <img
                        src={item.image}
                        alt={item.label}
                        className="w-10 h-10 object-contain"
                      />
                    </div>
                    <span className="text-xs font-semibold text-white leading-tight">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT — yellow block that shows through the cut */}
          <div className="relative lg:col-span-4 p-6 sm:p-8 lg:pl-4 flex items-center">
            <div className="absolute -bottom-16 -right-16 w-56 h-56 rounded-full bg-white/30 blur-2xl" />

            <div className="relative w-full text-center lg:text-left space-y-4">
              <div className="mx-auto lg:mx-0 w-16 h-16 rounded-2xl bg-white shadow-lg flex items-center justify-center rotate-3">
                <img
                  src="/images/calendar.png"
                  alt="calendar"
                  className="w-11 h-11 object-contain"
                />
              </div>

              <div>
                <div className="text-xl sm:text-2xl font-black text-[#0D133D] leading-tight">
                  New Batch Starts Soon!
                </div>
                <div className="text-sm font-medium text-[#0D133D]/70 mt-1">
                  Limited seats available · Enroll today
                </div>
              </div>

              <button
                type="button"
                onClick={() => onRegisterBatch?.("New Batch Registration")}
                className="group inline-flex items-center justify-center gap-2 pl-6 pr-2 py-2 rounded-full bg-[#0D133D] text-white text-sm font-extrabold hover:bg-primary shadow-lg transition cursor-pointer"
              >
                <span>Register Now</span>
                <span className="w-8 h-8 rounded-full bg-[#FFB800] text-[#0D133D] flex items-center justify-center group-hover:translate-x-0.5 transition">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
