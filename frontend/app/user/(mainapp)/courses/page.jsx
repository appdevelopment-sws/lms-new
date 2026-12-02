"use client";
import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllCourses } from "@/lib/store/features/courseSlice";
import CourseCard from "@/app/user/components/courseCard";
import { getMediaUrl } from "@/app/utils/getAssetsUrl";
import {
  Search,
  X,
  BookOpen,
  Sparkles,
  SlidersHorizontal,
  RotateCcw,
  AlertCircle,
} from "lucide-react";

const Courses = ({ enrolledIds = [], embedded = false }) => {
  const dispatch = useDispatch();
  const { courses = [], status, error } = useSelector((state) => state.course);
  const { user } = useSelector((state) => state.auth);

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLevel, setSelectedLevel] = useState("all");
  const [onlyFree, setOnlyFree] = useState(false);
  const [sortBy, setSortBy] = useState("popular");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    dispatch(getAllCourses());
  }, [dispatch]);

  const enrolledSet = useMemo(() => {
    const set = new Set(enrolledIds.map(String));
    if (user?._id) {
      courses.forEach((c) => {
        if (
          Array.isArray(c.enrolledUsers) &&
          c.enrolledUsers.some((uid) => String(uid?._id || uid) === String(user._id))
        ) {
          set.add(String(c._id));
        }
      });
    }
    return set;
  }, [enrolledIds, courses, user]);

  const categories = useMemo(() => {
    const map = new Map();
    courses.forEach((course) => {
      if (course.category?.name) {
        const key = course.category.name;
        const existing = map.get(key);
        map.set(key, {
          name: key,
          icon: course.category.icon || "",
          count: (existing?.count || 0) + 1,
        });
      }
    });
    return Array.from(map.values());
  }, [courses]);

  const filteredCourses = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();

    const list = courses.filter((course) => {
      const matchesCategory =
        selectedCategory === "all" ||
        course.category?.name === selectedCategory;

      const matchesLevel =
        selectedLevel === "all" ||
        course.level?.toLowerCase() === selectedLevel.toLowerCase();

      const isCourseFree = Boolean(course.isFree) || Number(course.price) === 0;
      const matchesFree = !onlyFree || isCourseFree;

      const matchesSearch =
        !q ||
        course.title?.toLowerCase().includes(q) ||
        course.description?.toLowerCase().includes(q) ||
        course.instructor?.name?.toLowerCase().includes(q) ||
        (Array.isArray(course.tags) &&
          course.tags.some((t) => String(t).toLowerCase().includes(q)));

      return matchesCategory && matchesLevel && matchesFree && matchesSearch;
    });

    const effectivePrice = (c) => {
      if (c.isFree || Number(c.price) === 0) return 0;
      const d = Number(c.discountPrice) || 0;
      const p = Number(c.price) || 0;
      return d > 0 && d < p ? d : p;
    };

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case "rating":
          return Number(b.rating?.average || 0) - Number(a.rating?.average || 0);
        case "price-low":
          return effectivePrice(a) - effectivePrice(b);
        case "price-high":
          return effectivePrice(b) - effectivePrice(a);
        case "popular":
        default:
          return (
            (b.enrolledUsers?.length || 0) - (a.enrolledUsers?.length || 0) ||
            Number(b.rating?.average || 0) - Number(a.rating?.average || 0)
          );
      }
    });
  }, [courses, selectedCategory, selectedLevel, onlyFree, sortBy, searchTerm]);

  const hasActiveFilters =
    selectedCategory !== "all" ||
    selectedLevel !== "all" ||
    onlyFree ||
    searchTerm.trim() !== "";

  const resetFilters = () => {
    setSelectedCategory("all");
    setSelectedLevel("all");
    setOnlyFree(false);
    setSortBy("popular");
    setSearchTerm("");
  };

  if (status === "loading" && courses.length === 0) {
    return (
      <section className={embedded ? "" : "min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8"}>
        <div className={embedded ? "" : "max-w-7xl mx-auto"}>
          <div className="animate-pulse space-y-6">
            <div className="h-14 rounded-2xl bg-slate-200/80" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                >
                  <div className="aspect-video bg-slate-200" />
                  <div className="p-5 space-y-3">
                    <div className="h-4 w-24 rounded bg-slate-200" />
                    <div className="h-5 w-4/5 rounded bg-slate-200" />
                    <div className="h-4 w-full rounded bg-slate-200" />
                    <div className="h-9 w-full rounded-xl bg-slate-200 mt-4" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (status === "failed") {
    return (
      <section className={embedded ? "" : "min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8"}>
        <div className={embedded ? "" : "max-w-7xl mx-auto"}>
          <div className="rounded-2xl border border-red-200 bg-red-50/80 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
              <div>
                <h2 className="text-sm font-bold text-red-900">
                  Couldn&apos;t load courses
                </h2>
                <p className="text-sm text-red-700 mt-0.5">
                  {error || "Please check your connection and try again."}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => dispatch(getAllCourses())}
              className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 transition-colors"
            >
              <RotateCcw className="h-4 w-4" />
              Retry
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className={
        embedded
          ? ""
          : "min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8"
      }
    >
      <div className={embedded ? "space-y-6" : "max-w-7xl mx-auto space-y-6"}>
        {/* Section Header + Search & Sort */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200/70 px-3 py-1 text-xs font-bold text-[#0745F2] mb-2">
              <Sparkles className="h-3.5 w-3.5 text-[#F59E0B]" />
              Course Catalog
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0D133D]">
              Explore Courses
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Discover mentor-led cohorts, foundational crash series, and exam masterclasses.
            </p>
          </div>

          {/* Search + Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div className="relative min-w-[260px] sm:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search courses, topics, mentors..."
                aria-label="Search courses"
                className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-9 py-2.5 text-sm text-[#0D133D] placeholder:text-slate-400 shadow-xs focus:border-[#0745F2] focus:outline-none focus:ring-2 focus:ring-[#0745F2]/20"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                aria-label="Filter by level"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 shadow-xs focus:border-[#0745F2] focus:outline-none focus:ring-2 focus:ring-[#0745F2]/20"
              >
                <option value="all">All Levels</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort courses"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 shadow-xs focus:border-[#0745F2] focus:outline-none focus:ring-2 focus:ring-[#0745F2]/20"
              >
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Pills + Free Toggle + Count */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 mr-1">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Filter:
            </span>
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all whitespace-nowrap ${
                selectedCategory === "all"
                  ? "bg-[#0D133D] text-white shadow-sm"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200/80"
              }`}
            >
              All ({courses.length})
            </button>

            {categories.map((cat) => (
              <button
                key={cat.name}
                type="button"
                onClick={() => setSelectedCategory(cat.name)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all whitespace-nowrap ${
                  selectedCategory === cat.name
                    ? "bg-[#0745F2] text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200/80"
                }`}
              >
                {cat.icon &&
                  (cat.icon.startsWith("/") || cat.icon.startsWith("http") ? (
                    <img
                      src={getMediaUrl(cat.icon)}
                      alt=""
                      className="h-3.5 w-3.5 rounded-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  ) : (
                    <span>{cat.icon}</span>
                  ))}
                <span>{cat.name}</span>
                <span
                  className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                    selectedCategory === cat.name
                      ? "bg-white/20 text-white"
                      : "bg-white text-slate-500"
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            ))}

            <button
              type="button"
              onClick={() => setOnlyFree((prev) => !prev)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold border transition-all whitespace-nowrap ${
                onlyFree
                  ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                  : "bg-emerald-50/70 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
              }`}
            >
              Free Only
            </button>
          </div>

          <div className="flex items-center gap-3 shrink-0 text-xs font-semibold text-slate-500">
            <span>
              Showing{" "}
              <strong className="text-[#0D133D]">{filteredCourses.length}</strong>{" "}
              {filteredCourses.length === 1 ? "course" : "courses"}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-[#0745F2] hover:underline font-bold"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Courses Grid */}
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <CourseCard
                key={course._id || course.id}
                course={course}
                isEnrolled={enrolledSet.has(String(course._id))}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-14 px-6 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-[#0745F2]">
              <BookOpen className="h-7 w-7" />
            </div>
            <h3 className="text-lg font-bold text-[#0D133D]">
              No matching courses found
            </h3>
            <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-500">
              Try clearing your search or switching category and level filters to explore all available programs.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#0745F2] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#0D133D] transition-colors"
              >
                <RotateCcw className="h-4 w-4" />
                Show all courses
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default Courses;
