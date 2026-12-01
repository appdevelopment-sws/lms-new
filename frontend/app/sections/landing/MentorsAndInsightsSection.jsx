"use client";

import React from "react";
import Link from "next/link";
import { Calendar, ArrowUpRight, Briefcase, Sparkles, BookOpen } from "lucide-react";
import { getMediaUrl } from "@/app/utils/getAssetsUrl";

const MENTORS = [
  {
    name: "Dr. Arvind Kumar",
    role: "Principal Mentor · Computer Science",
    exp: "14+ Yrs Experience",
    specialty: "Full Stack, Cloud & AI Systems",
    image: "/images/instructor.png",
  },
  {
    name: "Neha Sharma",
    role: "Lead Mentor · Data & Analytics",
    exp: "10+ Yrs Experience",
    specialty: "Python, SQL, Power BI & ML",
    image: "/images/team.png",
  },
  {
    name: "Rohan Verma",
    role: "Growth Strategist · Digital Media",
    exp: "9+ Yrs Experience",
    specialty: "SEO, Performance Ads & MarTech",
    image: "/images/workshops.png",
  },
  {
    name: "Prof. S. K. Mishra",
    role: "Academic Head · Foundation & Prep",
    exp: "16+ Yrs Experience",
    specialty: "Physics, Calculus & Exam Strategy",
    image: "/images/stsuccess.png",
  },
];

export default function MentorsAndInsightsSection({ displayBrand, blogs }) {
  return (
    <section className="py-20 bg-[#F8FAFC] border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* 1. Industry Mentors Grid */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#1D4ED8] text-xs font-bold uppercase tracking-wider mb-3">
                <Briefcase className="w-3.5 h-3.5" />
                Learn from Practitioners
              </span>
              <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
                Guided by Industry Veterans &amp; Academic Leaders
              </h2>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2563EB] hover:text-[#1D4ED8]"
            >
              <span>Meet Our Faculty</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MENTORS.map((mentor) => (
              <div
                key={mentor.name}
                className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-lg transition-all group"
              >
                <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                  <img
                    src={mentor.image}
                    alt={mentor.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/images/instructor.png";
                    }}
                  />
                  <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-[#0B1120]/80 backdrop-blur-md text-white text-[11px] font-semibold">
                    {mentor.exp}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#0F172A]">
                    {mentor.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#2563EB] mt-0.5">{mentor.role}</p>
                  <p className="text-xs text-slate-500 mt-2.5 pt-2.5 border-t border-slate-100">
                    {mentor.specialty}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Events, Masterclasses & Latest Insights */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold uppercase tracking-wider mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                Campus Drives &amp; Insights
              </span>
              <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
                Latest Events, Placements &amp; Stories at {displayBrand}
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2563EB] hover:text-[#1D4ED8]"
            >
              <span>All Insights</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogs.map((blog) => {
              const thumb = blog.thumbnail?.startsWith("/images/")
                ? blog.thumbnail
                : blog.thumbnail
                ? getMediaUrl(blog.thumbnail)
                : "/images/blog1.png";

              const dateLabel = blog.createdAt
                ? new Date(blog.createdAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })
                : "Recent";

              return (
                <article
                  key={blog._id || blog.title}
                  className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col group"
                >
                  <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                    <img
                      src={thumb}
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "/images/blog1.png";
                      }}
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-[#0F172A] text-[11px] font-bold shadow-sm">
                      {blog.category || "Campus Update"}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium mb-2">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{dateLabel}</span>
                    </div>

                    <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#0F172A] leading-snug line-clamp-2 group-hover:text-[#2563EB] transition-colors">
                      {blog.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                      {blog.excerpt ||
                        "Explore highlights from our recent academic drives, workshops, and learner milestones."}
                    </p>

                    <div className="mt-auto pt-4">
                      <Link
                        href="/blog"
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#2563EB] hover:text-[#1D4ED8]"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Read Story</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
