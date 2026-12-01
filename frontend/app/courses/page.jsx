"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Search,
  BookOpen,
  Star,
  Users,
  Clock,
  CheckCircle2,
  Award,
  ChevronRight,
  ChevronDown,
  GraduationCap,
  Sparkles,
  X,
  ArrowRight,
  Layers,
  PhoneCall,
  User,
  SlidersHorizontal,
  RefreshCw,
} from "lucide-react";
import TopBar from "../sections/TopBar";
import Nav from "../sections/Nav";
import Footer from "../sections/Footer";
import CardPatternOverlay from "../sections/landing/CardPatternOverlay";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { toast } from "sonner";
import { brandName } from "../contants";
import { usePlatformSettings } from "@/hooks/usePlatformSettings";
import { courseService } from "@/services/course.service";
import { getMediaUrl } from "@/app/utils/getAssetsUrl";

const EDGE_CARDS = [
  {
    title: "Mentor-Led Live Cohorts",
    desc: "Learn directly from industry practitioners and senior faculty with structured weekly reviews.",
    icon: GraduationCap,
    color: "text-[#0745F2] bg-blue-50 border-blue-200/80",
    surface: "from-white via-[#F4F8FF] to-[#E8F0FF]",
    accent: "blue",
  },
  {
    title: "Dedicated Doubt Counters",
    desc: "Individual doubt clearance sessions ensuring total conceptual clarity on every topic.",
    icon: CheckCircle2,
    color: "text-amber-600 bg-amber-50 border-amber-200/80",
    surface: "from-white via-[#FFFDF6] to-[#FEF3C7]/45",
    accent: "amber",
  },
  {
    title: "Hands-On Labs & Capstones",
    desc: "Build portfolio-grade projects, real-world case studies, and timed mock assessments.",
    icon: Layers,
    color: "text-emerald-600 bg-emerald-50 border-emerald-200/80",
    surface: "from-white via-[#F4FDF9] to-[#D1FAE5]/45",
    accent: "emerald",
  },
  {
    title: "Career & Placement Support",
    desc: "Resume engineering, mock interviews, and direct hiring drives with leading partner companies.",
    icon: Award,
    color: "text-indigo-600 bg-indigo-50 border-indigo-200/80",
    surface: "from-white via-[#F6F7FF] to-[#E0E7FF]/60",
    accent: "indigo",
  },
];

export default function CoursesPage() {
  const router = useRouter();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const settings = usePlatformSettings();
  const displayBrand = settings.platformName || brandName;

  const pageRef = useRef(null);
  const progressRef = useRef(null);

  const [backendCourses, setBackendCourses] = useState([]);
  const [backendCategories, setBackendCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [onlyFree, setOnlyFree] = useState(false);
  const [sortBy, setSortBy] = useState("popular");

  // Sync optional ?category= query parameter from landing/navbar links
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const catParam = params.get("category");
    if (catParam && catParam.trim()) {
      setSelectedCategory(catParam.trim());
    }
  }, []);

  // Fetch courses and categories strictly from backend
  const fetchCoursesData = async (isMountedRef = { current: true }) => {
    try {
      setIsLoading(true);
      setLoadError(false);

      const [coursesRes, categoriesRes] = await Promise.allSettled([
        courseService.getAllCourses({ limit: 100 }),
        courseService.getAllCategories(),
      ]);

      let loadedCourses = [];
      if (coursesRes.status === "fulfilled" && coursesRes.value) {
        const val = coursesRes.value;
        if (Array.isArray(val)) {
          loadedCourses = val;
        } else if (Array.isArray(val.courses)) {
          loadedCourses = val.courses;
        }
      }

      let loadedCategories = [];
      if (categoriesRes.status === "fulfilled" && categoriesRes.value) {
        const cVal = categoriesRes.value;
        const catArr = Array.isArray(cVal) ? cVal : cVal.categories || [];
        loadedCategories = catArr
          .filter((c) => c && c.name && c.isActive !== false)
          .map((c) => c.name);
      }

      if (coursesRes.status === "rejected" && categoriesRes.status === "rejected") {
        if (isMountedRef.current) setLoadError(true);
      }

      if (isMountedRef.current) {
        setBackendCourses(loadedCourses);
        setBackendCategories(loadedCategories);
      }
    } catch {
      if (isMountedRef.current) {
        setBackendCourses([]);
        setBackendCategories([]);
        setLoadError(true);
      }
    } finally {
      if (isMountedRef.current) {
        setIsLoading(false);
      }
    }
  };

  useEffect(() => {
    const isMountedRef = { current: true };
    fetchCoursesData(isMountedRef);
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  // GSAP scroll progress & scroll-triggered section choreography
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const root = pageRef.current;
      if (!root) return;

      if (progressRef.current) {
        gsap.to(progressRef.current, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.15,
          },
        });
      }

      const scrollSections = root.querySelectorAll("[data-scroll-section]");
      scrollSections.forEach((sec) => {
        const revealEls = sec.querySelectorAll("[data-scroll-reveal]");
        if (revealEls.length > 0) {
          gsap.from(revealEls, {
            y: 26,
            opacity: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: sec,
              start: "top 92%",
              once: true,
            },
          });
        }
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, pageRef);

    const root = pageRef.current;
    let rafId = null;
    const scheduleRefresh = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => ScrollTrigger.refresh());
    };
    const ro =
      typeof ResizeObserver !== "undefined" && root
        ? new ResizeObserver(scheduleRefresh)
        : null;
    if (ro && root) ro.observe(root);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro?.disconnect();
      ctx.revert();
    };
  }, []);

  // Format backend courses to uniform structure
  const normalizedBackendCourses = useMemo(() => {
    return backendCourses.map((c) => {
      const categoryName =
        c.category?.name ||
        (typeof c.category === "string" ? c.category : "General Program");

      const totalLectures =
        c.sections?.reduce((acc, s) => acc + (s.lessons?.length || 0), 0) || 0;
      const totalQuizzes =
        c.sections?.reduce((acc, s) => acc + (s.quizzes?.length || 0), 0) || 0;
      const durationHours = c.totalDuration
        ? Math.round(c.totalDuration / 60)
        : null;

      const discountPercent =
        c.price && c.discountPrice && c.price > c.discountPrice
          ? Math.round(((c.price - c.discountPrice) / c.price) * 100)
          : 0;

      const displayPrice = c.isFree
        ? "100% Free"
        : c.discountPrice
        ? `₹${c.discountPrice}`
        : c.price
        ? `₹${c.price}`
        : "Admission Open";

      return {
        id: c._id,
        _id: c._id,
        slug: c.slug || c._id,
        title: c.title,
        category: categoryName,
        target:
          c.target ||
          (c.level
            ? `${c.level.charAt(0).toUpperCase() + c.level.slice(1)} Level`
            : "All Learners"),
        subjects:
          c.tags && c.tags.length > 0 ? c.tags : [categoryName, c.level || "Core"],
        duration: durationHours
          ? `${durationHours} Hours Online`
          : "Self-Paced / Live Cohort",
        lessons:
          totalLectures > 0 ? `${totalLectures} Lectures` : "Full Course Content",
        tests:
          totalQuizzes > 0
            ? `${totalQuizzes} Quizzes & Tests`
            : "Assessments & Projects",
        rating:
          typeof c.rating === "object"
            ? c.rating?.average || 4.9
            : c.rating || 4.9,
        reviewsCount:
          typeof c.rating === "object"
            ? c.rating?.count || 120
            : c.reviewsCount || 120,
        students: c.enrolledUsers?.length
          ? `${c.enrolledUsers.length}+ Enrolled`
          : "Admission Open",
        price: displayPrice,
        rawPrice: c.price,
        discountPrice: c.discountPrice,
        discountPercent,
        isFree: Boolean(c.isFree || c.price === 0),
        badge: c.level ? c.level.toUpperCase() : categoryName,
        img: c.thumbnail
          ? getMediaUrl(c.thumbnail)
          : "/images/smartLearning.png",
        description:
          c.description ||
          "Master key concepts with structured lectures, hands-on projects, and interactive mentor feedback.",
        curriculum:
          c.sections && c.sections.length > 0
            ? c.sections.map(
                (s) =>
                  `${s.title}${
                    s.lessons?.length ? ` (${s.lessons.length} lessons)` : ""
                  }`
              )
            : c.whatYouWillLearn && c.whatYouWillLearn.length > 0
            ? c.whatYouWillLearn
            : [
                "Full conceptual coverage with real-world examples",
                "Regular revision notes & downloadable resources",
                "Dedicated doubt clearance & mentor feedback",
              ],
        sections: c.sections || [],
        whatYouWillLearn: c.whatYouWillLearn || [],
        requirements: c.requirements || [],
        instructor: c.instructor?.name || `${displayBrand} Faculty`,
        instructorEmail: c.instructor?.email,
        instructorImage: c.instructor?.profileImage
          ? getMediaUrl(c.instructor.profileImage)
          : null,
        isBackend: true,
      };
    });
  }, [backendCourses, displayBrand]);

  const activeCourseData = normalizedBackendCourses;

  // Compute category counts and sort populated backend categories first
  const { categories, categoryCounts, dynamicQuickTags, heroStats } = useMemo(() => {
    const counts = {};
    const tagSet = new Set();
    let ratingSum = 0;
    let freeCount = 0;

    activeCourseData.forEach((c) => {
      const cat = c.category || "General Program";
      counts[cat] = (counts[cat] || 0) + 1;
      if (c.category) tagSet.add(c.category);
      if (Array.isArray(c.subjects)) {
        c.subjects.forEach((s) => {
          if (s && s !== "Core") tagSet.add(s);
        });
      }
      ratingSum += Number(c.rating) || 0;
      if (c.isFree) freeCount += 1;
    });

    const allCatNames = Array.from(
      new Set([...backendCategories, ...Object.keys(counts)])
    ).sort((a, b) => (counts[b] || 0) - (counts[a] || 0));

    const avgRating =
      activeCourseData.length > 0
        ? (ratingSum / activeCourseData.length).toFixed(1)
        : "—";

    return {
      categories: ["All", ...allCatNames],
      categoryCounts: counts,
      dynamicQuickTags: Array.from(tagSet).slice(0, 6),
      heroStats: {
        totalPrograms: activeCourseData.length,
        totalCategories: allCatNames.length,
        avgRating,
        freeCount,
      },
    };
  }, [activeCourseData, backendCategories]);

  const filteredCourses = useMemo(() => {
    return activeCourseData
      .filter((c) => {
        const matchesQuery =
          query.trim() === "" ||
          c.title?.toLowerCase().includes(query.toLowerCase()) ||
          c.target?.toLowerCase().includes(query.toLowerCase()) ||
          c.description?.toLowerCase().includes(query.toLowerCase()) ||
          c.category?.toLowerCase().includes(query.toLowerCase()) ||
          (Array.isArray(c.subjects) &&
            c.subjects.some((s) => s.toLowerCase().includes(query.toLowerCase())));

        const matchesCat =
          selectedCategory === "All" || c.category === selectedCategory;

        const matchesFree = onlyFree ? c.isFree === true : true;

        return matchesQuery && matchesCat && matchesFree;
      })
      .sort((a, b) => {
        if (sortBy === "rating") return (b.rating || 0) - (a.rating || 0);
        if (sortBy === "reviews")
          return (b.reviewsCount || 0) - (a.reviewsCount || 0);
        return 0;
      });
  }, [activeCourseData, query, selectedCategory, onlyFree, sortBy]);

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory("All");
    setOnlyFree(false);
    setSortBy("popular");
  };

  const handleEnroll = (course) => {
    if (!isAuthenticated) {
      toast.info("Please login or sign up to enroll in this course");
      const targetUrl = course.isBackend
        ? `/courses/${course._id || course.id}`
        : `/courses/${course.id}`;
      router.push(`/user/login?redirect=${encodeURIComponent(targetUrl)}`);
      return;
    }

    if (course.isBackend) {
      router.push(`/user/courses/${course._id}/${course.slug}`);
    } else {
      router.push("/admission");
    }
  };

  return (
    <div
      ref={pageRef}
      className="min-h-screen bg-[#F8FAFC] text-[#0D133D] font-sans antialiased overflow-x-clip selection:bg-[#0745F2] selection:text-white"
    >
      {/* Top Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[60] h-[3px] pointer-events-none bg-transparent"
      >
        <div
          ref={progressRef}
          className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-[#0745F2] via-[#38BDF8] to-[#FFB800]"
        />
      </div>

      <TopBar />
      <Nav sticky />

      <main>
        {/* ================= HERO SECTION (Royal Blue Theme) ================= */}
        <section className="relative pt-12 pb-14 sm:pt-16 sm:pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#021982] via-[#0428AE] to-[#0745F2] text-white overflow-hidden">
          {/* Architectural Grid & Ambient Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:44px_44px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[340px] rounded-full bg-[#38BDF8]/20 blur-3xl"
          />

          <div className="relative max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-[0.14em] bg-white/12 border border-white/20 text-blue-100 backdrop-blur-md mb-6">
                <Sparkles className="w-3.5 h-3.5 text-[#FFE066]" />
                <span>Skill &amp; Career Catalog • {displayBrand}</span>
              </span>

              <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-5xl lg:text-[54px] font-extrabold mb-5 tracking-tight leading-[1.1]">
                Explore Our{" "}
                <span className="text-[#FFE066]">Courses &amp; Cohorts</span>
              </h1>

              <p className="max-w-2xl mx-auto text-blue-100/90 text-sm sm:text-base lg:text-lg leading-relaxed mb-8">
                Structured mentor-led programs, hands-on project labs, and dedicated placement preparation designed to help you master high-demand skills.
              </p>
            </motion.div>

            {/* Frosted White Search Box */}
            <motion.form
              onSubmit={(e) => e.preventDefault()}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="max-w-2xl mx-auto bg-white rounded-2xl p-2 shadow-[0_24px_60px_-15px_rgba(2,10,45,0.55)] border border-white/60 flex items-center gap-2 sm:gap-3"
            >
              <div className="pl-3 text-[#0745F2]">
                <Search className="w-5 h-5" />
              </div>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search courses and cohorts"
                placeholder="Search courses by title, category, or topic..."
                className="flex-1 bg-transparent py-2 text-[#0D133D] placeholder:text-slate-400 text-sm sm:text-base outline-none min-w-0"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="p-1.5 rounded-full text-slate-400 hover:text-[#0D133D] hover:bg-slate-100 cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="submit"
                className="px-5 sm:px-6 py-2.5 rounded-xl font-bold bg-[#0745F2] hover:bg-[#0535C4] text-white text-xs sm:text-sm transition-all shadow-md shadow-[#0745F2]/25 cursor-pointer shrink-0"
              >
                Search
              </button>
            </motion.form>

            {/* Dynamic Quick Tag Pills from Backend Courses */}
            {dynamicQuickTags.length > 0 && (
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                <span className="text-[11px] font-semibold text-blue-200/80 mr-1">
                  Topics:
                </span>
                {dynamicQuickTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setQuery(tag)}
                    className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-[11px] font-semibold text-blue-100 hover:text-white transition-colors cursor-pointer"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            )}

            {/* Dynamic Hero Metrics Strip */}
            <div className="mt-9 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto">
              {[
                {
                  icon: BookOpen,
                  value: isLoading ? "—" : `${heroStats.totalPrograms}`,
                  label: "Published Courses",
                },
                {
                  icon: Layers,
                  value: isLoading ? "—" : `${heroStats.totalCategories}`,
                  label: "Course Categories",
                },
                {
                  icon: Star,
                  value: isLoading ? "—" : heroStats.avgRating,
                  label: "Average Rating",
                },
                {
                  icon: Sparkles,
                  value: isLoading ? "—" : `${heroStats.freeCount}`,
                  label: "Free Courses",
                },
              ].map(({ icon: Icon, value, label }) => (
                <div
                  key={label}
                  className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 px-3 py-3 text-center"
                >
                  <div className="flex items-center justify-center gap-1.5">
                    <Icon className="w-3.5 h-3.5 text-[#FFE066]" />
                    <span className="font-[family-name:var(--font-display)] text-base sm:text-lg font-extrabold text-white">
                      {value}
                    </span>
                  </div>
                  <p className="text-[11px] text-blue-100/85 font-medium mt-0.5">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= STRAIGHT STICKY FILTER DOCK ================= */}
        <section className="sticky top-[62px] sm:top-[65px] z-30 bg-white/95 backdrop-blur-xl border-y border-slate-200/80 shadow-[0_8px_24px_-12px_rgba(13,19,61,0.08)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col gap-3">
            {/* Top Row: Category Tabs (Wrapped cleanly so pills never cut off mid-word) */}
            <div
              role="tablist"
              aria-label="Course categories"
              className="flex flex-wrap items-center gap-2"
            >
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                const count =
                  cat === "All"
                    ? activeCourseData.length
                    : categoryCounts[cat] || 0;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                      active
                        ? "bg-[#0745F2] text-white border-[#0745F2] shadow-[0_8px_20px_-6px_rgba(7,69,242,0.5)]"
                        : "bg-slate-100/80 text-slate-700 border-slate-200/80 hover:bg-[#0745F2]/[0.08] hover:text-[#0745F2] hover:border-[#0745F2]/25"
                    }`}
                  >
                    <span>{cat}</span>
                    {!isLoading && (
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                          active
                            ? "bg-white/20 text-white"
                            : "bg-white text-slate-500 border border-slate-200/70"
                        }`}
                      >
                        {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Bottom Row: Free Pill + Sort + Reset */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  aria-pressed={onlyFree}
                  onClick={() => setOnlyFree((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                    onlyFree
                      ? "bg-emerald-50 border-emerald-300 text-emerald-700 shadow-xs"
                      : "bg-slate-50 border-slate-200/90 text-slate-600 hover:border-slate-300"
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      onlyFree ? "bg-emerald-500" : "bg-slate-300"
                    }`}
                  />
                  <span>Free Courses Only</span>
                </button>

                {(query || selectedCategory !== "All" || onlyFree) && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="text-xs font-bold text-[#0745F2] hover:underline whitespace-nowrap cursor-pointer px-1"
                  >
                    Reset All
                  </button>
                )}
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200/90 bg-slate-50/80 ml-auto">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#0745F2]" />
                <label htmlFor="course-sort" className="sr-only">
                  Sort courses
                </label>
                <select
                  id="course-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent text-xs sm:text-sm font-semibold text-[#0D133D] outline-none cursor-pointer pr-1"
                >
                  <option value="popular">Most Popular</option>
                  <option value="rating">Highest Rated</option>
                  <option value="reviews">Most Reviewed</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* ================= COURSES GRID (Patterned Tinted Cards) ================= */}
        <section className="relative py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(7,69,242,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(7,69,242,0.03)_1px,transparent_1px)] [background-size:48px_48px]"
          />

          <div className="relative max-w-7xl mx-auto">
            {/* Active Result Summary */}
            <div className="flex items-center justify-between gap-4 mb-8">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-extrabold text-[#0D133D] tracking-tight">
                    {selectedCategory === "All"
                      ? "All Academic & Career Programs"
                      : selectedCategory}
                  </h2>
                  {backendCourses.length > 0 && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 border border-emerald-200 text-emerald-700">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      <span>Live Catalog</span>
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Showing <strong className="text-[#0D133D]">{filteredCourses.length}</strong>{" "}
                  {filteredCourses.length === 1 ? "program" : "programs"}
                </p>
              </div>

              <Link
                href="/admission"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200/90 hover:border-[#0745F2]/40 text-xs sm:text-sm font-bold text-[#0745F2] shadow-2xs transition-colors"
              >
                <span>Admission Guide</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Loading Skeleton */}
            {isLoading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div
                    key={i}
                    className="bg-white rounded-[24px] overflow-hidden border border-blue-100 shadow-sm animate-pulse flex flex-col justify-between"
                  >
                    <div>
                      <div className="h-52 bg-slate-200" />
                      <div className="p-6 space-y-3">
                        <div className="h-5 bg-slate-200 rounded w-3/4" />
                        <div className="h-4 bg-slate-100 rounded w-full" />
                        <div className="h-4 bg-slate-100 rounded w-5/6" />
                        <div className="flex gap-2 pt-2">
                          <div className="h-6 w-16 bg-slate-100 rounded-md" />
                          <div className="h-6 w-20 bg-slate-100 rounded-md" />
                        </div>
                      </div>
                    </div>
                    <div className="p-6 pt-0">
                      <div className="h-10 bg-slate-200 rounded-xl mt-4" />
                    </div>
                  </div>
                ))}
              </div>
            ) : loadError && activeCourseData.length === 0 ? (
              <div className="relative overflow-hidden text-center py-20 bg-gradient-to-br from-white via-[#F4F8FF] to-[#E8F0FF] rounded-3xl border border-blue-200/70 p-8 shadow-sm">
                <CardPatternOverlay variant="showcase" accent="blue" />
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-[#0745F2]/10 text-[#0745F2] flex items-center justify-center mx-auto mb-4">
                    <RefreshCw className="w-7 h-7" />
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#0D133D]">
                    Unable to load courses from server
                  </h3>
                  <p className="text-slate-600 text-sm mt-1.5 max-w-md mx-auto">
                    Please make sure the backend API is running and try refreshing the catalog.
                  </p>
                  <button
                    type="button"
                    onClick={() => fetchCoursesData()}
                    className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-bold bg-[#0745F2] hover:bg-[#0535C4] text-white text-sm shadow-md shadow-[#0745F2]/25 transition cursor-pointer"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>Retry</span>
                  </button>
                </div>
              </div>
            ) : filteredCourses.length === 0 ? (
              <div className="relative overflow-hidden text-center py-20 bg-gradient-to-br from-white via-[#F4F8FF] to-[#E8F0FF] rounded-3xl border border-blue-200/70 p-8 shadow-sm">
                <CardPatternOverlay variant="showcase" accent="blue" />
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-[#0745F2]/10 text-[#0745F2] flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="w-7 h-7" />
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#0D133D]">
                    {activeCourseData.length === 0
                      ? "No published courses available yet"
                      : "No courses match your filters"}
                  </h3>
                  <p className="text-slate-600 text-sm mt-1.5 max-w-md mx-auto">
                    {activeCourseData.length === 0
                      ? "Courses added and published from the admin dashboard will appear here automatically."
                      : query
                      ? `We couldn't find any programs matching "${query}". Try adjusting your search or clearing active filters.`
                      : "No courses are currently available in this category. Try selecting another category or viewing all programs."}
                  </p>
                  {(query || selectedCategory !== "All" || onlyFree) && (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="mt-6 px-6 py-2.5 rounded-full font-bold bg-[#0745F2] hover:bg-[#0535C4] text-white text-sm shadow-md shadow-[#0745F2]/25 transition cursor-pointer"
                    >
                      View All Programs
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
                {filteredCourses.map((course) => {
                  const detailHref = `/courses/${course._id || course.id}`;
                  return (
                    <motion.article
                      key={course.id || course._id}
                      layout
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-white via-[#F6F9FF] to-[#EBF2FF] border border-blue-200/75 shadow-[0_14px_36px_-16px_rgba(13,19,61,0.16)] hover:shadow-[0_24px_54px_-14px_rgba(7,69,242,0.25)] hover:-translate-y-1 transition-[transform,box-shadow] duration-300 flex flex-col justify-between group"
                    >
                      <CardPatternOverlay variant="tile" accent="blue" showTopBar={false} />

                      <div className="relative z-10">
                        {/* Thumbnail Stage */}
                        <Link
                          href={detailHref}
                          className="block h-52 w-full overflow-hidden relative bg-[#0D133D]"
                        >
                          <img
                            src={course.img}
                            alt={course.title}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = "/images/smartLearning.png";
                            }}
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D133D]/85 via-[#0D133D]/20 to-transparent" />

                          {/* Badges */}
                          <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-1.5">
                            {course.badge && (
                              <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-[#0745F2] text-white shadow-md">
                                {course.badge}
                              </span>
                            )}
                            {course.isFree && (
                              <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-600 text-white shadow-md">
                                100% Free
                              </span>
                            )}
                            {course.discountPercent > 0 && !course.isFree && (
                              <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#FFB800] text-[#0D133D] shadow-md">
                                {course.discountPercent}% OFF
                              </span>
                            )}
                          </div>

                          <div className="absolute bottom-3 left-3.5 right-3.5 text-white text-xs flex items-center justify-between gap-2 font-medium">
                            <span className="bg-[#0D133D]/75 backdrop-blur-md border border-white/15 px-2.5 py-1 rounded-lg truncate">
                              {course.target}
                            </span>
                            <div className="flex items-center gap-1 text-[#FFE066] font-bold bg-[#0D133D]/75 backdrop-blur-md border border-white/15 px-2.5 py-1 rounded-lg shrink-0">
                              <Star className="w-3.5 h-3.5 fill-current" />
                              <span>{course.rating}</span>
                              <span className="text-blue-200/80 font-normal">
                                ({course.reviewsCount})
                              </span>
                            </div>
                          </div>
                        </Link>

                        {/* Card Content */}
                        <div className="p-6 pb-4">
                          <Link
                            href={detailHref}
                            className="block font-[family-name:var(--font-display)] text-lg sm:text-xl font-extrabold text-[#0D133D] group-hover:text-[#0745F2] transition-colors leading-snug mb-2"
                          >
                            {course.title}
                          </Link>

                          <p className="text-slate-600 text-sm line-clamp-2 leading-relaxed mb-4">
                            {course.description}
                          </p>

                          {course.instructor && (
                            <div className="flex items-center gap-2 mb-3.5 text-xs text-slate-500">
                              {course.instructorImage ? (
                                <img
                                  src={course.instructorImage}
                                  alt={course.instructor}
                                  className="w-5 h-5 rounded-full object-cover ring-1 ring-blue-200"
                                />
                              ) : (
                                <span className="w-5 h-5 rounded-full bg-[#0745F2]/10 text-[#0745F2] flex items-center justify-center">
                                  <User className="w-3 h-3" />
                                </span>
                              )}
                              <span className="font-semibold text-[#0D133D]">
                                {course.instructor}
                              </span>
                            </div>
                          )}

                          {/* Subject tags */}
                          <div className="flex flex-wrap gap-1.5 mb-5">
                            {course.subjects?.slice(0, 3).map((sub, i) => (
                              <span
                                key={i}
                                className="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-white/90 text-[#0745F2] border border-blue-200/75 shadow-2xs"
                              >
                                {sub}
                              </span>
                            ))}
                            {course.subjects?.length > 3 && (
                              <span className="text-[11px] font-medium text-slate-400 self-center">
                                +{course.subjects.length - 3} more
                              </span>
                            )}
                          </div>

                          {/* Program stats */}
                          <div className="grid grid-cols-2 gap-2.5 p-3 rounded-xl bg-white/80 backdrop-blur-xs border border-blue-200/65 text-xs text-slate-600">
                            <div className="flex items-center gap-1.5 min-w-0">
                              <BookOpen className="w-3.5 h-3.5 text-[#0745F2] shrink-0" />
                              <span className="truncate font-medium">{course.lessons}</span>
                            </div>
                            <div className="flex items-center gap-1.5 min-w-0">
                              <Award className="w-3.5 h-3.5 text-[#0745F2] shrink-0" />
                              <span className="truncate font-medium">{course.tests}</span>
                            </div>
                            <div className="flex items-center gap-1.5 min-w-0">
                              <Clock className="w-3.5 h-3.5 text-[#0745F2] shrink-0" />
                              <span className="truncate font-medium">{course.duration}</span>
                            </div>
                            <div className="flex items-center gap-1.5 min-w-0">
                              <Users className="w-3.5 h-3.5 text-[#0745F2] shrink-0" />
                              <span className="truncate font-medium">{course.students}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Card Footer */}
                      <div className="relative z-10 p-6 pt-2">
                        <div className="flex items-center justify-between mb-4 pt-3 border-t border-blue-200/50">
                          <div>
                            <span className="text-[11px] text-slate-500 block font-medium">
                              Program Fee / Access
                            </span>
                            <div className="flex items-baseline gap-2">
                              <span
                                className={`font-[family-name:var(--font-display)] text-base font-extrabold ${
                                  course.isFree ? "text-emerald-600" : "text-[#0745F2]"
                                }`}
                              >
                                {course.price}
                              </span>
                              {course.discountPrice && course.rawPrice && (
                                <span className="text-xs text-slate-400 line-through">
                                  ₹{course.rawPrice}
                                </span>
                              )}
                            </div>
                          </div>

                          <Link
                            href={detailHref}
                            className="text-xs font-bold text-[#0D133D] hover:text-[#0745F2] flex items-center gap-0.5 py-1 transition-colors"
                          >
                            <span>Curriculum</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>

                        <div className="grid grid-cols-2 gap-2.5">
                          <Link
                            href={detailHref}
                            className="w-full py-2.5 px-3 rounded-xl border border-blue-200/80 bg-white/90 hover:bg-white text-[#0D133D] text-xs font-bold transition text-center"
                          >
                            View Syllabus
                          </Link>

                          <button
                            type="button"
                            onClick={() => handleEnroll(course)}
                            className="w-full py-2.5 px-3 rounded-xl bg-[#0745F2] hover:bg-[#0535C4] text-white text-xs font-bold transition text-center shadow-[0_8px_20px_-6px_rgba(7,69,242,0.5)] cursor-pointer flex items-center justify-center gap-1"
                          >
                            <span>{course.isFree ? "Start Learning" : "Enroll Now"}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* ================= WHY LEARN HERE (Royal Blue Scroll Section) ================= */}
        <section
          data-scroll-section
          className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#021982] via-[#0428AE] to-[#021B8A] text-white overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:40px_40px]"
          />

          <div className="relative max-w-7xl mx-auto">
            <div data-scroll-reveal className="text-center max-w-2xl mx-auto mb-14">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/12 border border-white/20 text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFE066]">
                Academic &amp; Career Edge
              </span>
              <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-extrabold mt-3 mb-3 tracking-tight">
                Why Learners &amp; Parents Choose {displayBrand}
              </h2>
              <p className="text-blue-100/90 text-sm sm:text-base">
                Structured mentorship, dedicated doubt resolution, and practical labs built for measurable outcomes.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {EDGE_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    data-scroll-reveal
                    className={`relative overflow-hidden p-6 rounded-2xl bg-gradient-to-br ${card.surface} text-[#0D133D] border border-white/60 shadow-xl hover:-translate-y-1 transition-[transform,box-shadow] duration-300`}
                  >
                    <CardPatternOverlay
                      variant="tile"
                      accent={card.accent}
                      showTopBar={false}
                    />
                    <div
                      className={`relative z-10 w-12 h-12 rounded-xl border flex items-center justify-center mb-4 shadow-xs ${card.color}`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="relative z-10 font-[family-name:var(--font-display)] text-lg font-extrabold mb-2">
                      {card.title}
                    </h3>
                    <p className="relative z-10 text-sm text-slate-600 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= ADMISSION CTA SHOWCASE ================= */}
        <section data-scroll-section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div
            data-scroll-reveal
            className="max-w-6xl mx-auto rounded-[28px] sm:rounded-[36px] bg-gradient-to-br from-[#021982] via-[#0428AE] to-[#0745F2] text-white p-8 sm:p-14 shadow-[0_30px_70px_-20px_rgba(2,25,130,0.45)] relative overflow-hidden border border-white/15"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:40px_40px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -bottom-16 w-80 h-80 bg-[#38BDF8]/20 rounded-full blur-3xl"
            />

            <div className="max-w-2xl relative z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/12 border border-white/20 text-[11px] uppercase font-bold tracking-[0.14em] text-[#FFE066]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {settings.announcement || "Admissions Open"}
              </span>
              <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-extrabold mt-4 mb-4 leading-tight">
                Ready to Accelerate Your Learning at {displayBrand}?
              </h2>
              <p className="text-blue-100/90 text-sm sm:text-base leading-relaxed mb-8">
                Apply online for upcoming cohorts, scholarship assessments, and 1-on-1 program counseling. Limited seats per batch ensure personalized mentor attention.
              </p>

              <div className="flex flex-wrap gap-3.5">
                <Link
                  href="/admission"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold bg-[#FFB800] hover:bg-[#F59E0B] text-[#0D133D] text-sm transition-all shadow-lg shadow-black/20 hover:-translate-y-0.5"
                >
                  <span>Apply for Admission</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold border border-white/40 bg-white/[0.08] hover:bg-white/15 text-white text-sm transition-all backdrop-blur-sm"
                >
                  <PhoneCall className="w-4 h-4 text-[#FFE066]" />
                  <span>Contact Counselors</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ================= FAQ SECTION ================= */}
        <section data-scroll-section className="pb-24 pt-6 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-4xl mx-auto">
            <div data-scroll-reveal className="text-center mb-12">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0745F2]">
                Quick Answers
              </span>
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold text-[#0D133D] mt-2 tracking-tight">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-4">
              {[
                {
                  q: "How can I enroll in live cohort or campus courses?",
                  a: `You can apply directly online through our Admission page or visit the ${displayBrand} campus. Our counselors will guide you through batch timings, fee structures, and scholarship options.`,
                },
                {
                  q: "Are the Free Online courses accessible anytime?",
                  a: "Yes! All free online modules and revision resources are accessible at zero cost to help learners build strong conceptual foundations.",
                },
                {
                  q: "How are doubt-clearing and mentorship sessions conducted?",
                  a: "Alongside live classes, learners get dedicated doubt-clearing counters and 1:1 mentor reviews to resolve project, coding, or subject questions.",
                },
                {
                  q: "What placement and career support is included?",
                  a: "Cohorts include portfolio engineering, resume reviews, mock technical/HR interviews, and direct hiring drives through our placement cell.",
                },
              ].map((faq, i) => (
                <details
                  key={i}
                  data-scroll-reveal
                  className="group relative overflow-hidden bg-gradient-to-br from-white via-[#F8FAFF] to-[#EEF4FF] p-5 rounded-2xl border border-blue-200/70 shadow-2xs cursor-pointer [&_summary::-webkit-details-marker]:hidden"
                >
                  <summary className="flex items-center justify-between gap-4 text-base font-bold text-[#0D133D]">
                    <span>{faq.q}</span>
                    <span className="p-1.5 rounded-lg bg-[#0745F2]/10 text-[#0745F2] group-open:rotate-180 transition-transform shrink-0">
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </summary>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed border-t border-blue-200/50 pt-3">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
