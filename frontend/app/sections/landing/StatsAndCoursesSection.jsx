"use client";

import React from "react";
import Link from "next/link";
import {
  Users,
  Building2,
  TrendingUp,
  Layers,
  Award,
  ArrowRight,
  GraduationCap,
  Laptop,
  UserCheck,
  BadgeCheck,
  Briefcase,
  Calendar,
} from "lucide-react";

const STATS = [
  { image: "/images/people Background Removed.png", value: "5000+", label: "Students Trained" },
  { image: "/images/building Background Removed.png", value: "200+", label: "Hiring Partners" },
  { image: "/images/progress Background Removed.png", value: "90%+", label: "Placement Success" },
  { image: "/images/industry Background Removed.png", value: "50+", label: "Industry Projects" },
  { image: "/images/placed Background Removed.png", value: "1000+", label: "Students Placed" },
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

  const cardBgPalette = [
    "bg-slate-50 border-slate-200",
    "bg-sky-50/70 border-sky-200",
    "bg-amber-50/70 border-amber-200",
    "bg-emerald-50/70 border-emerald-200",
    "bg-indigo-50/70 border-indigo-200",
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

      {/* Our Popular Courses */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0D133D]">
            Our Popular <span className="text-primary">Courses</span>
          </h2>
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#0D133D]/20 text-sm font-bold text-[#0D133D] hover:bg-[#0D133D] hover:text-white transition self-start sm:self-auto"
          >
            <span>View All Courses</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {displayCourses.map((course, idx) => {
            const bgClass = course.bg || cardBgPalette[idx % cardBgPalette.length];
            const courseHref = course._id ? `/courses/${course._id}` : "/courses";
            return (
              <div
                key={course._id || idx}
                className={`rounded-2xl border p-5 flex flex-col justify-between transition hover:shadow-md ${bgClass}`}
              >
                <div className="space-y-2">
                  <h3 className="text-base font-extrabold text-[#0D133D] line-clamp-2">
                    {course.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2">
                    {course.subtitle ||
                      course.shortDescription ||
                      course.category?.name ||
                      "Industry-ready curriculum with live projects"}
                  </p>
                </div>

                <div className="pt-5">
                  <Link
                    href={courseHref}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-bold text-[#0D133D] hover:bg-[#FFB800] hover:border-[#FFB800] transition"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why Choose + New Batch Banner */}
{/* Why Choose + New Batch Banner */}
<section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
  <div className="rounded-2xl border border-slate-200 overflow-hidden bg-primary grid grid-cols-1 lg:grid-cols-12 items-stretch">
    
    {/* LEFT: Why Choose (cut on the right side) */}
    {/* LEFT: Why Choose (cut on the right side) */}
<div
  className="lg:col-span-7 bg-white
             lg:[clip-path:polygon(0_0,100%_0,calc(100%-64px)_100%,0_100%)]"
>
  <div className="h-full bg-primarylight p-5 sm:p-6 lg:pr-20 space-y-4">
    <h3 className="text-lg sm:text-xl font-extrabold text-[#0D133D]">
      Why Choose <span className="text-primary">{displayBrand}</span>?
    </h3>

    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
      {WHY_CHOOSE.map((item, idx) => (
        <div key={idx} className="flex flex-col items-center text-center gap-2 p-2">
          <div className="w-12 h-12 rounded-full flex items-center justify-center overflow-hidden">
            <img src={item.image} alt={item.label} className="w-11 h-11 object-contain" />
          </div>
          <span className="text-xs font-semibold text-[#0D133D] leading-tight">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  </div>
</div>

    {/* RIGHT: New Batch card (sits on the colored block behind the cut) */}
    <div className="lg:col-span-5 flex items-center p-4 sm:p-5 lg:pl-2">
      <div className="w-full rounded-xl bg-white border border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0">
            <img src="/images/calendar.png" alt="calendar" className="w-11 h-11 object-contain" />
          </div>
          <div>
            <div className="text-sm font-extrabold text-primary">New Batch Starts Soon!</div>
            <div className="text-xs text-slate-500 mt-0.5">
              Limited seats available · Enroll today
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onRegisterBatch?.("New Batch Registration")}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FFB800] text-[#0D133D] text-xs font-extrabold hover:bg-[#e5a600] transition shrink-0 cursor-pointer"
        >
          <span>Register Now</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  </div>
</section>
    </div>
  );
}
