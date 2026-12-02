"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Star, Clock, ArrowRight, BookOpen } from "lucide-react";
import CardPatternOverlay from "./CardPatternOverlay";
import { getMediaUrl } from "@/app/utils/getAssetsUrl";
import {
  usePublicCatalog,
  formatCourseDuration,
  formatCoursePrice,
} from "@/hooks/usePublicCatalog";

const CARD_ACCENTS = [
  "from-blue-100 to-indigo-50",
  "from-amber-100 to-orange-50",
  "from-emerald-100 to-teal-50",
  "from-sky-100 to-blue-50",
];

export default function CareerTrackExplorerSection({ onApplyClick }) {
  const { courses, categories, isLoading } = usePublicCatalog();

  const tracks = useMemo(() => {
    const grouped = {};
    courses.forEach((c) => {
      const catName = c.category?.name || "General";
      if (!grouped[catName]) grouped[catName] = [];
      grouped[catName].push(c);
    });

    const categoryMetaMap = {};
    categories.forEach((cat) => {
      categoryMetaMap[cat.name] = cat;
    });

    const orderedNames = Array.from(
      new Set([
        ...Object.keys(grouped),
        ...categories.map((c) => c.name),
      ])
    ).sort((a, b) => (grouped[b]?.length || 0) - (grouped[a]?.length || 0));

    return orderedNames.map((catName) => {
      const catCourses = grouped[catName] || [];
      const catMeta = categoryMetaMap[catName];

      const toolSet = new Set();
      let ratingSum = 0;
      catCourses.forEach((c) => {
        if (Array.isArray(c.tags)) {
          c.tags.forEach((t) => t && toolSet.add(t));
        }
        if (c.level) {
          toolSet.add(c.level.charAt(0).toUpperCase() + c.level.slice(1));
        }
        ratingSum +=
          typeof c.rating === "object" ? c.rating?.average || 4.9 : c.rating || 4.9;
      });

      const avgRating =
        catCourses.length > 0 ? (ratingSum / catCourses.length).toFixed(1) : "—";

      return {
        id: catMeta?._id || catName,
        label: catName,
        title: catName,
        tools:
          toolSet.size > 0
            ? Array.from(toolSet).slice(0, 6)
            : [catName, "Live Sessions", "Assessments"],
        courseCount: catCourses.length,
        avgRating,
        summary:
          catMeta?.description ||
          (catCourses.length > 0
            ? `Explore ${catCourses.length} structured ${
                catCourses.length === 1 ? "program" : "programs"
              } under ${catName} with live instruction and practice assessments.`
            : `Upcoming batches and structured modules for ${catName}.`),
        courses: catCourses.slice(0, 4).map((c, idx) => ({
          id: c._id,
          title: c.title,
          duration: formatCourseDuration(c.totalDuration),
          priceLabel: formatCoursePrice(c),
          rating: Number(
            typeof c.rating === "object"
              ? c.rating?.average || 4.9
              : c.rating || 4.9
          ).toFixed(1),
          image: c.thumbnail
            ? getMediaUrl(c.thumbnail)
            : "/images/smartLearning.png",
          accent: CARD_ACCENTS[idx % CARD_ACCENTS.length],
        })),
      };
    });
  }, [categories, courses]);

  const [activeId, setActiveId] = useState(null);
  const effectiveId =
    activeId && tracks.some((t) => t.id === activeId)
      ? activeId
      : tracks[0]?.id || null;
  const active = tracks.find((t) => t.id === effectiveId) || tracks[0] || null;

  return (
    <section className="py-20 bg-[#F8FAFC] border-y border-slate-200/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Choose Your Learning Track
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Browse active categories and compare published courses side by side.
          </p>
        </div>

        {isLoading ? (
          <div className="rounded-3xl bg-white border border-blue-200/70 p-8 animate-pulse">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 space-y-4">
                <div className="h-7 w-48 bg-slate-200 rounded" />
                <div className="h-24 w-full bg-slate-100 rounded-2xl" />
              </div>
              <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
                <div className="h-64 rounded-2xl bg-slate-100" />
                <div className="h-64 rounded-2xl bg-slate-100" />
              </div>
            </div>
          </div>
        ) : !active ? null : (
          <>
            {/* Wrapped Tabs so categories never cut off mid-word */}
            <div
              role="tablist"
              aria-label="Course category explorer"
              className="flex flex-wrap items-center justify-center gap-2 pb-2 mb-8"
            >
              {tracks.map((track) => {
                const selected = track.id === active.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveId(track.id)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap border cursor-pointer ${
                      selected
                        ? "bg-[#0745F2] text-white border-[#0745F2] shadow-md"
                        : "bg-white text-slate-700 border-slate-200 hover:border-blue-300"
                    }`}
                  >
                    <span>{track.label}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                        selected
                          ? "bg-white/20 text-white"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {track.courseCount}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Explorer Panel */}
            <div
              role="tabpanel"
              className="relative overflow-hidden bg-gradient-to-br from-white via-[#F4F7FF] to-[#E8F0FF] rounded-3xl border border-blue-200/70 shadow-lg p-5 sm:p-8"
            >
              <CardPatternOverlay variant="showcase" accent="blue" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Info & Tools */}
                <div className="lg:col-span-5 space-y-5">
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#0F172A]">
                    {active.title}
                  </h3>

                  {/* Dynamic Topic Pills */}
                  <div className="flex flex-wrap gap-2">
                    {active.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1 rounded-full bg-white/90 text-[#0745F2] text-xs font-bold border border-blue-200/80 shadow-2xs"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  {/* 2 Dynamic Stat Boxes */}
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div className="p-3.5 rounded-2xl bg-white/85 backdrop-blur-sm border border-blue-200/70 shadow-2xs">
                      <p className="text-[11px] font-semibold text-slate-500">
                        Published Courses
                      </p>
                      <p className="font-[family-name:var(--font-display)] text-lg font-extrabold text-[#0F172A] mt-0.5">
                        {active.courseCount}
                      </p>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-white/85 backdrop-blur-sm border border-blue-200/70 shadow-2xs">
                      <p className="text-[11px] font-semibold text-slate-500">
                        Avg. Rating
                      </p>
                      <p className="font-[family-name:var(--font-display)] text-lg font-extrabold text-[#10B981] mt-0.5">
                        {active.avgRating === "—" ? "New Track" : `${active.avgRating} / 5`}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {active.summary}
                  </p>
                </div>

                {/* Right Dynamic Course Cards */}
                <div
                  className={`lg:col-span-7 grid grid-cols-1 ${
                    active.courses.length === 1 ? "" : "sm:grid-cols-2"
                  } gap-5`}
                >
                  {active.courses.length === 0 ? (
                    <div className="sm:col-span-2 rounded-2xl border border-blue-200/75 bg-white/85 p-8 text-center">
                      <BookOpen className="w-8 h-8 text-[#0745F2] mx-auto mb-2" />
                      <p className="font-bold text-[#0D133D] text-sm">
                        No courses published in {active.title} yet
                      </p>
                      <p className="text-xs text-slate-500 mt-1 mb-4">
                        Talk to our academic counselors for upcoming batch dates in this category.
                      </p>
                      <button
                        type="button"
                        onClick={() => onApplyClick?.(active.title)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0745F2] text-white text-xs font-bold cursor-pointer"
                      >
                        <span>Request Batch Info</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    active.courses.map((course) => (
                      <div
                        key={course.id}
                        className="relative rounded-2xl border border-blue-200/75 bg-gradient-to-br from-white via-[#F8FAFF] to-[#EEF4FF] overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-[transform,box-shadow] duration-300 flex flex-col"
                      >
                        <CardPatternOverlay
                          variant="tile"
                          accent="blue"
                          showTopBar={false}
                        />

                        <div
                          className={`relative z-10 h-36 bg-gradient-to-br ${course.accent} p-4 flex items-center justify-center overflow-hidden`}
                        >
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(13,19,61,0.12)_1px,transparent_1px)] [background-size:14px_14px]"
                          />
                          <img
                            src={course.image}
                            alt={course.title}
                            className="relative z-10 h-28 w-28 rounded-2xl object-cover shadow-md border-2 border-white"
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = "/images/smartLearning.png";
                            }}
                          />
                        </div>

                        <div className="relative z-10 p-4 flex-1 flex flex-col">
                          <h4 className="font-[family-name:var(--font-display)] font-bold text-base text-[#0F172A] leading-snug line-clamp-2">
                            {course.title}
                          </h4>

                          <div className="flex items-center justify-between text-xs text-slate-500 mt-3 pb-3 border-b border-blue-200/50">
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
                              href={`/courses/${course.id}`}
                              className="text-center py-2 rounded-lg border border-blue-200/80 bg-white/80 hover:bg-white text-xs font-bold text-[#0F172A]"
                            >
                              Syllabus
                            </Link>
                            <button
                              type="button"
                              onClick={() => onApplyClick?.(course.title)}
                              className="inline-flex items-center justify-center gap-1 py-2 rounded-lg bg-[#0745F2] hover:bg-[#0535C4] text-white text-xs font-bold cursor-pointer"
                            >
                              <span>Apply</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
