"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Calendar,
  Play,
  ArrowRight,
  Star,
  BookOpen,
} from "lucide-react";
import { getMediaUrl } from "@/app/utils/getAssetsUrl";

const MASTERCLASSES = [
  {
    title: "Build Automated Business Dashboards with Power BI & AI",
    speaker: "Neha Sharma · Lead Data Mentor",
    date: "This Saturday · 7:00 PM IST",
    image: "/images/instructor.png",
    gradient: "from-[#021982] via-[#0745F2] to-[#0EA5E9]",
  },
  {
    title: "Full Stack Architecture: From Next.js UI to Production APIs",
    speaker: "Dr. Arvind Kumar · Principal Engineer",
    date: "Sunday · 11:00 AM IST",
    image: "/images/team.png",
    gradient: "from-[#1E1B4B] via-[#4338CA] to-[#2563EB]",
  },
  {
    title: "Performance Marketing & AI Funnels That Scale ROI",
    speaker: "Rohan Verma · Growth Strategist",
    date: "Wednesday · 8:00 PM IST",
    image: "/images/workshops.png",
    gradient: "from-[#0F172A] via-[#1D4ED8] to-[#0284C7]",
  },
];

const LEARNER_STORIES = [
  {
    name: "Ankit Raj",
    role: "Software Engineer",
    quote: "The live code reviews and mock interviews helped me transition into a full-stack product role.",
    image: "/images/pic4.jpg",
  },
  {
    name: "Priya Kumari",
    role: "Data Analyst",
    quote: "Building real Power BI & SQL dashboards gave me a portfolio hiring managers actually loved.",
    image: "/images/stsuccess.png",
  },
  {
    name: "Saurabh Mishra",
    role: "Performance Marketer",
    quote: "Running live ad campaigns during the cohort made my interviews feel effortless.",
    image: "/images/pic5.jpg",
  },
  {
    name: "Riya Verma",
    role: "UI/UX Designer",
    quote: "Weekly design critiques helped me build a clean case-study portfolio from scratch.",
    image: "/images/blog2.png",
  },
  {
    name: "Aman Gupta",
    role: "Cloud & Security Analyst",
    quote: "Hands-on lab simulations prepared me for real-world security assessments.",
    image: "/images/blog3.png",
  },
];

export default function MasterclassesAndStoriesSection({
  displayBrand,
  blogs,
  onRegisterMasterclass,
}) {
  const [mcOffset, setMcOffset] = useState(0);
  const [activeStory, setActiveStory] = useState(0);

  const visibleMasterclasses = [
    MASTERCLASSES[mcOffset % MASTERCLASSES.length],
    MASTERCLASSES[(mcOffset + 1) % MASTERCLASSES.length],
  ];

  const featuredStory = LEARNER_STORIES[activeStory] || LEARNER_STORIES[0];

  return (
    <>
      {/* 1. Free Masterclasses Carousel Section */}
      <section
        id="masterclasses"
        className="py-20 bg-[#F8FAFC] border-y border-slate-200/70 scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Intro & Controls */}
            <div className="lg:col-span-4 space-y-4">
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold text-[#0F172A] tracking-tight">
                Free Masterclasses
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Join live weekend sessions with senior mentors to test-drive our teaching style and explore high-growth career paths.
              </p>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    setMcOffset((prev) => (prev - 1 + MASTERCLASSES.length) % MASTERCLASSES.length)
                  }
                  aria-label="Previous masterclass"
                  className="w-10 h-10 rounded-full bg-white border border-slate-200 hover:border-[#0745F2] text-slate-700 flex items-center justify-center shadow-sm transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setMcOffset((prev) => (prev + 1) % MASTERCLASSES.length)}
                  aria-label="Next masterclass"
                  className="w-10 h-10 rounded-full bg-white border border-slate-200 hover:border-[#0745F2] text-slate-700 flex items-center justify-center shadow-sm transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <Link
                  href="/courses"
                  className="text-xs font-bold text-[#0745F2] hover:underline ml-2"
                >
                  See all sessions →
                </Link>
              </div>
            </div>

            {/* Right 2 Vibrant Gradient Masterclass Cards */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {visibleMasterclasses.map((mc) => (
                <div
                  key={mc.title}
                  className={`rounded-2xl bg-gradient-to-br ${mc.gradient} text-white p-6 shadow-xl flex flex-col justify-between min-h-[250px] relative overflow-hidden`}
                >
                  <div className="relative z-10 flex items-start justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm text-[11px] font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                      Live Free Session
                    </span>
                    <img
                      src={mc.image}
                      alt={mc.speaker}
                      className="w-14 h-14 rounded-xl object-cover object-top border-2 border-white/60 shadow-md shrink-0"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "/images/instructor.png";
                      }}
                    />
                  </div>

                  <div className="relative z-10 mt-4">
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-extrabold leading-snug">
                      {mc.title}
                    </h3>
                    <p className="text-xs text-blue-100 mt-1.5">{mc.speaker}</p>
                  </div>

                  <div className="relative z-10 mt-5 pt-4 border-t border-white/15 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-blue-100">
                      <Calendar className="w-3.5 h-3.5 text-[#FFE066]" />
                      {mc.date}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRegisterMasterclass?.(mc.title)}
                      className="px-3.5 py-1.5 rounded-lg bg-white text-[#021982] hover:bg-blue-50 text-xs font-extrabold transition-colors"
                    >
                      Register Free
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Hear From Our Learners + Featured Story + Insights */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Vertical Portrait Learner Cards */}
          <div>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
                Hear From Our Learners
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Real career transitions from learners mentored at {displayBrand}.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {LEARNER_STORIES.map((story, idx) => (
                <button
                  key={story.name}
                  type="button"
                  onClick={() => setActiveStory(idx)}
                  className={`group relative aspect-[3/4] rounded-2xl overflow-hidden text-left shadow-md transition-all ${
                    activeStory === idx
                      ? "ring-4 ring-[#0745F2] scale-[1.02]"
                      : "hover:scale-[1.02]"
                  }`}
                >
                  <img
                    src={story.image}
                    alt={story.name}
                    className="w-full h-full object-cover object-top"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/images/stsuccess.png";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120]/90 via-[#0B1120]/20 to-transparent" />
                  <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-[#0745F2] flex items-center justify-center shadow">
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                  </span>
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <p className="font-[family-name:var(--font-display)] font-bold text-sm leading-tight">
                      {story.name}
                    </p>
                    <p className="text-[11px] text-blue-200 mt-0.5">{story.role}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 2-Column Community Spotlight Card */}
          <div className="rounded-3xl bg-[#F8FAFC] border border-slate-200/80 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-lg bg-slate-200">
                <img
                  src={featuredStory.image}
                  alt={featuredStory.name}
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/images/stsuccess.png";
                  }}
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" />
                ))}
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-extrabold text-[#0F172A]">
                &ldquo;{featuredStory.quote}&rdquo;
              </h3>
              <div>
                <p className="font-bold text-sm text-[#0F172A]">{featuredStory.name}</p>
                <p className="text-xs text-[#0745F2] font-semibold">{featuredStory.role}</p>
              </div>

              <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {LEARNER_STORIES.map((s, idx) => (
                    <button
                      key={s.name}
                      type="button"
                      onClick={() => setActiveStory(idx)}
                      aria-label={`Read story from ${s.name}`}
                      className={`w-9 h-9 rounded-lg overflow-hidden border-2 transition-all ${
                        activeStory === idx ? "border-[#0745F2] scale-110" : "border-white opacity-70"
                      }`}
                    >
                      <img
                        src={s.image}
                        alt={s.name}
                        className="w-full h-full object-cover object-top"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = "/images/stsuccess.png";
                        }}
                      />
                    </button>
                  ))}
                </div>

                <Link
                  href="/career"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0745F2] hover:underline"
                >
                  <span>View Placement Stories</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Dynamic Free Resources & Insights (from /blogs?limit=3) */}
          {blogs && blogs.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-extrabold text-[#0F172A]">
                  Latest Guides &amp; Community Updates
                </h3>
                <Link
                  href="/blog"
                  className="text-xs sm:text-sm font-bold text-[#0745F2] hover:underline"
                >
                  View All →
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {blogs.map((blog) => {
                  const thumb = blog.thumbnail?.startsWith("/images/")
                    ? blog.thumbnail
                    : blog.thumbnail
                    ? getMediaUrl(blog.thumbnail)
                    : "/images/blog1.png";

                  return (
                    <Link
                      key={blog._id || blog.title}
                      href="/blog"
                      className="group rounded-2xl border border-slate-200/90 bg-white overflow-hidden hover:shadow-lg transition-all flex flex-col"
                    >
                      <div className="aspect-[16/9] bg-slate-100 overflow-hidden">
                        <img
                          src={thumb}
                          alt={blog.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = "/images/blog1.png";
                          }}
                        />
                      </div>
                      <div className="p-4 flex-1 flex flex-col">
                        <span className="text-[11px] font-bold text-[#0745F2] uppercase tracking-wider">
                          {blog.category || "Resource"}
                        </span>
                        <h4 className="font-[family-name:var(--font-display)] font-bold text-sm text-[#0F172A] mt-1 line-clamp-2 group-hover:text-[#0745F2]">
                          {blog.title}
                        </h4>
                        <span className="mt-auto pt-3 inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                          <BookOpen className="w-3.5 h-3.5" />
                          Read Article
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
