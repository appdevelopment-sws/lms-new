"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Clock,
  Layers,
  Users,
  ArrowRight,
  CheckCircle2,
  Star,
  PhoneCall,
  BookOpen,
} from "lucide-react";
import CardPatternOverlay from "./CardPatternOverlay";
import { getMediaUrl } from "@/app/utils/getAssetsUrl";
import {
  usePublicCatalog,
  getCategoryIcon,
  formatCourseDuration,
  formatCoursePrice,
} from "@/hooks/usePublicCatalog";

export default function MentorshipSpotlightSection({ onRequestCallback }) {
  const { courses, isLoading } = usePublicCatalog();

  const tracks = useMemo(() => {
    const categoryCounts = {};
    courses.forEach((c) => {
      const cat = c.category?.name || "Program";
      categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;
    });

    return courses.slice(0, 6).map((c) => {
      const categoryName = c.category?.name || "Featured Program";
      const tabLabel =
        categoryCounts[categoryName] > 1 || c.title.length <= 26
          ? c.title.length > 28
            ? `${c.title.slice(0, 26).trim()}…`
            : c.title
          : categoryName;

      const ratingAvg =
        typeof c.rating === "object"
          ? c.rating?.average || 4.9
          : c.rating || 4.9;
      const ratingCount =
        typeof c.rating === "object" ? c.rating?.count || 0 : 0;

      const modulesCount = Array.isArray(c.sections) ? c.sections.length : 0;
      const lessonsCount = Array.isArray(c.sections)
        ? c.sections.reduce((sum, s) => sum + (s.lessons?.length || 0), 0)
        : 0;

      const outcomes =
        Array.isArray(c.whatYouWillLearn) && c.whatYouWillLearn.length > 0
          ? c.whatYouWillLearn.slice(0, 3)
          : Array.isArray(c.sections) && c.sections.length > 0
          ? c.sections.slice(0, 3).map((s) => s.title)
          : [
              `Instructor-guided curriculum in ${categoryName}`,
              "Structured practice assessments & revision",
              "Direct doubt resolution & progress tracking",
            ];

      const skills =
        Array.isArray(c.tags) && c.tags.length > 0
          ? c.tags.slice(0, 6)
          : [categoryName, c.level || "Structured", c.language || "English"];

      return {
        id: c._id,
        tab: tabLabel,
        categoryName,
        icon: getCategoryIcon(categoryName),
        badge: c.isFree
          ? "100% Free"
          : c.level
          ? `${c.level.charAt(0).toUpperCase() + c.level.slice(1)} Track`
          : categoryName,
        rating: Number(ratingAvg).toFixed(1),
        reviews: ratingCount > 0 ? `${ratingCount} Reviews` : "Verified Program",
        title: c.title,
        description: c.description,
        duration: formatCourseDuration(c.totalDuration),
        projects:
          modulesCount > 0
            ? `${modulesCount} Modules${lessonsCount ? ` · ${lessonsCount} Lessons` : ""}`
            : "Structured Modules",
        format: formatCoursePrice(c),
        enrolledText:
          c.enrolledUsers?.length > 0
            ? `${c.enrolledUsers.length}+ Learners Enrolled`
            : `${categoryName} · Admissions Open`,
        image: c.thumbnail
          ? getMediaUrl(c.thumbnail)
          : "/images/instructor.png",
        skills,
        outcomes,
      };
    });
  }, [courses]);

  const [activeId, setActiveId] = useState(null);
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const imageWrapRef = useRef(null);
  const imageRef = useRef(null);
  const detailsRef = useRef(null);
  const tabRefs = useRef([]);
  const hasMounted = useRef(false);

  const effectiveActiveId =
    activeId && tracks.some((t) => t.id === activeId)
      ? activeId
      : tracks[0]?.id || null;

  const activeIndex = Math.max(
    0,
    tracks.findIndex((t) => t.id === effectiveActiveId)
  );
  const active = tracks[activeIndex] || tracks[0] || null;

  // Scroll-triggered section entrance & image parallax
  useEffect(() => {
    if (typeof window === "undefined" || tracks.length === 0) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from("[data-ms-header]", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "opacity,transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 90%",
          once: true,
        },
      });

      gsap.from("[data-ms-tabs]", {
        y: 20,
        opacity: 0,
        duration: 0.65,
        delay: 0.05,
        ease: "power3.out",
        clearProps: "opacity,transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 90%",
          once: true,
        },
      });

      if (cardRef.current) {
        gsap.from(cardRef.current, {
          y: 36,
          opacity: 0,
          scale: 0.98,
          duration: 0.8,
          ease: "power3.out",
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 92%",
            once: true,
          },
        });
      }

      if (imageRef.current && imageWrapRef.current) {
        gsap.fromTo(
          imageRef.current,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: imageWrapRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [tracks.length]);

  // Tab switch GSAP choreography
  useEffect(() => {
    if (!active) return;
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { clipPath: "inset(0 0 12% 0 round 16px)", opacity: 0.4 },
          {
            clipPath: "inset(0 0 0% 0 round 16px)",
            opacity: 1,
            duration: 0.6,
            ease: "power3.out",
          }
        );
      }

      const staggerTargets = detailsRef.current?.querySelectorAll("[data-ms-stagger]");
      if (staggerTargets && staggerTargets.length > 0) {
        gsap.fromTo(
          staggerTargets,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.05,
            ease: "power2.out",
            clearProps: "opacity,transform",
          }
        );
      }
    }, cardRef);

    return () => ctx.revert();
  }, [active?.id]);

  const selectTab = (index) => {
    const track = tracks[index];
    if (!track) return;
    setActiveId(track.id);
    const btn = tabRefs.current[index];
    if (btn) {
      btn.focus();
      btn.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  };

  const handleTabKeyDown = (e, index) => {
    const count = tracks.length;
    if (count === 0) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      selectTab((index + 1) % count);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      selectTab((index - 1 + count) % count);
    } else if (e.key === "Home") {
      e.preventDefault();
      selectTab(0);
    } else if (e.key === "End") {
      e.preventDefault();
      selectTab(count - 1);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="mentorship-programs"
      className="relative bg-[#F8FAFC] scroll-mt-20 isolate"
    >
      {/* Rounded Architectural Section Breaker */}
      <div className="relative rounded-t-[32px] sm:rounded-t-[48px] bg-gradient-to-b from-[#1553DB] via-[#0B32B0] to-[#021982] pt-12 pb-16 sm:pt-16 sm:pb-24 overflow-hidden shadow-[0_-20px_50px_-20px_rgba(13,19,61,0.22)]">
        {/* Floating Breaker Pill */}
        <div className="flex justify-center mb-6 px-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/12 backdrop-blur-md border border-white/20 text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-100 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFB800]" />
            <span>Live Courses &amp; Mentorship</span>
            <span className="text-white/35">•</span>
            <span className="text-white">
              {isLoading ? "Loading Catalog" : `${courses.length} Active Programs`}
            </span>
          </div>
        </div>

        {/* Subtle architectural grid & soft ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_40%,black_50%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 -z-10 w-[860px] h-[380px] rounded-full bg-white/10 blur-3xl"
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Editorial Header */}
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2
              data-ms-header
              className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-white tracking-tight leading-[1.1]"
            >
              Featured Courses &amp; Programs
            </h2>
            <p
              data-ms-header
              className="text-sm sm:text-base text-blue-100/85 mt-3 leading-relaxed"
            >
              Explore our published courses directly from our curriculum catalog, review modules, and enroll online.
            </p>
          </div>

          {isLoading ? (
            <div className="rounded-[28px] bg-white/95 p-6 sm:p-8 shadow-2xl animate-pulse">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-5 h-[360px] rounded-2xl bg-slate-200" />
                <div className="lg:col-span-7 space-y-4 py-4">
                  <div className="h-6 w-32 bg-slate-200 rounded-full" />
                  <div className="h-9 w-3/4 bg-slate-200 rounded-lg" />
                  <div className="h-4 w-full bg-slate-100 rounded" />
                  <div className="h-4 w-5/6 bg-slate-100 rounded" />
                  <div className="h-24 w-full bg-slate-100 rounded-2xl mt-6" />
                </div>
              </div>
            </div>
          ) : !active ? (
            <div className="rounded-[28px] bg-white/95 p-10 text-center shadow-2xl">
              <BookOpen className="w-10 h-10 text-[#0745F2] mx-auto mb-3" />
              <h3 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#0D133D]">
                Courses Coming Soon
              </h3>
              <p className="text-sm text-slate-600 mt-1 mb-5">
                New batches are being published. Visit our catalog or request a callback for batch schedules.
              </p>
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0745F2] text-white text-sm font-bold"
              >
                <span>Browse Catalog</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <>
              {/* Segmented Track Selector */}
              <div data-ms-tabs className="flex justify-center mb-8">
                <div
                  role="tablist"
                  aria-label="Published programs"
                  className="inline-flex flex-wrap justify-center items-center gap-1.5 p-1.5 rounded-2xl bg-white/[0.08] backdrop-blur-md border border-white/15 shadow-lg max-w-full"
                >
                  {tracks.map((track, idx) => {
                    const selected = track.id === active.id;
                    const TabIcon = track.icon;
                    return (
                      <button
                        key={track.id}
                        ref={(el) => {
                          tabRefs.current[idx] = el;
                        }}
                        id={`tab-${track.id}`}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        tabIndex={selected ? 0 : -1}
                        onClick={() => selectTab(idx)}
                        onKeyDown={(e) => handleTabKeyDown(e, idx)}
                        className={`relative shrink-0 inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-1 focus-visible:ring-offset-[#09123B] ${
                          selected
                            ? "bg-white text-[#0D133D] shadow-[0_10px_25px_-6px_rgba(2,10,45,0.5)]"
                            : "text-blue-100/85 hover:text-white hover:bg-white/10"
                        }`}
                      >
                        <TabIcon
                          className={`w-4 h-4 shrink-0 ${
                            selected ? "text-[#0745F2]" : ""
                          }`}
                        />
                        <span>{track.tab}</span>
                        {selected && (
                          <span
                            aria-hidden="true"
                            className="absolute bottom-1 left-1/2 -translate-x-1/2 w-5 h-[2px] rounded-full bg-[#0745F2]"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Main Showcase Card */}
              <div
                ref={cardRef}
                role="tabpanel"
                aria-labelledby={`tab-${active.id}`}
                className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-white via-[#F3F7FF] to-[#E6EEFF] border border-white/50 shadow-[0_32px_80px_-20px_rgba(2,10,45,0.65)] p-4 sm:p-6 lg:p-8"
              >
                <CardPatternOverlay variant="showcase" accent="blue" />

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-stretch">
                  {/* Left: Editorial Visual Stage */}
                  <div
                    ref={imageWrapRef}
                    className="lg:col-span-5 relative rounded-2xl overflow-hidden bg-[#0D133D] min-h-[340px] sm:min-h-[430px] group"
                  >
                    <img
                      ref={imageRef}
                      src={active.image}
                      alt={active.title}
                      className="w-full h-[112%] -mt-[6%] object-cover object-top will-change-transform"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "/images/instructor.png";
                      }}
                    />

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D133D] via-[#0D133D]/25 to-transparent"
                    />

                    {/* Top-left Rating Pill */}
                    <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-[#0F172A] text-xs font-bold shadow-md">
                      <Star className="w-3.5 h-3.5 text-[#FFB800] fill-[#FFB800]" />
                      <span>{active.rating}</span>
                      <span className="text-slate-400 font-normal">·</span>
                      <span className="text-slate-600 font-semibold">
                        {active.reviews}
                      </span>
                    </div>

                    {/* Bottom Glassmorphic Editorial Caption */}
                    <div className="absolute inset-x-3 bottom-3 rounded-xl bg-[#0D133D]/80 backdrop-blur-md border border-white/15 p-4 text-white">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-[#FFE066] font-semibold truncate">
                          0{activeIndex + 1} / {active.categoryName}
                        </p>
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300 shrink-0">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          Enrolling
                        </span>
                      </div>
                      <p className="text-sm font-bold text-white mt-1 truncate">
                        {active.enrolledText}
                      </p>
                    </div>
                  </div>

                  {/* Right: Program Details */}
                  <div
                    ref={detailsRef}
                    className="lg:col-span-7 flex flex-col justify-between gap-6 py-1"
                  >
                    <div className="space-y-4">
                      <div
                        data-ms-stagger
                        className="flex flex-wrap items-center gap-3"
                      >
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0745F2]/[0.08] border border-[#0745F2]/20 text-[#0745F2] text-xs font-bold">
                          {active.badge}
                        </span>
                        <span className="text-xs font-medium text-slate-500">
                          {active.duration} · {active.format}
                        </span>
                      </div>

                      <h3
                        data-ms-stagger
                        className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#0F172A] tracking-tight leading-[1.15]"
                      >
                        {active.title}
                      </h3>

                      <p
                        data-ms-stagger
                        className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl line-clamp-3"
                      >
                        {active.description}
                      </p>

                      <ul data-ms-stagger className="space-y-2.5 pt-1">
                        {active.outcomes.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-slate-700"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#0745F2] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Core Stack */}
                    <div
                      data-ms-stagger
                      className="space-y-2.5 pt-2 border-t border-blue-200/50"
                    >
                      <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
                        Topics &amp; Focus Areas
                      </p>
                      <div className="flex flex-wrap items-center gap-2">
                        {active.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-3 py-1.5 rounded-lg bg-white/90 backdrop-blur-xs border border-blue-200/70 text-xs font-semibold text-[#0F172A] shadow-2xs hover:border-[#0745F2]/50 hover:bg-white transition-colors"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Architectural Metrics Strip */}
                    <div
                      data-ms-stagger
                      className="grid grid-cols-3 rounded-2xl border border-blue-200/70 divide-x divide-blue-200/60 bg-white/85 backdrop-blur-sm shadow-xs"
                    >
                      {[
                        { icon: Clock, label: "Duration", value: active.duration },
                        { icon: Layers, label: "Curriculum", value: active.projects },
                        { icon: Users, label: "Course Fee", value: active.format },
                      ].map(({ icon: Icon, label, value }) => (
                        <div
                          key={label}
                          className="flex items-center gap-3 p-3 sm:p-4 min-w-0"
                        >
                          <span className="hidden sm:grid place-items-center w-9 h-9 rounded-xl bg-[#0745F2]/[0.08] border border-[#0745F2]/15 text-[#0745F2] shrink-0">
                            <Icon className="w-4 h-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-[11px] font-medium text-slate-500">
                              {label}
                            </p>
                            <p className="text-xs sm:text-sm font-extrabold text-[#0F172A] truncate">
                              {value}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Action Row */}
                    <div
                      data-ms-stagger
                      className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1"
                    >
                      <Link
                        href={`/courses/${active.id}`}
                        className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0745F2] hover:bg-[#0535C4] text-white text-sm font-bold shadow-[0_12px_24px_-8px_rgba(7,69,242,0.55)] transition-all hover:-translate-y-0.5"
                      >
                        <span>Explore Program</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => onRequestCallback?.(active.title)}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-[#0F172A] text-sm font-bold border border-slate-200 hover:border-[#0745F2]/40 transition-all hover:-translate-y-0.5 cursor-pointer"
                      >
                        <PhoneCall className="w-4 h-4 text-[#0745F2]" />
                        <span>Request Callback</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
