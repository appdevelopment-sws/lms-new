"use client";

import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  BookOpen,
  Star,
  Users,
  Clock,
  CheckCircle2,
  Award,
  ChevronRight,
  GraduationCap,
  Filter,
  Sparkles,
  X,
  Calendar,
  Check,
  ArrowRight,
  Layers,
  HelpCircle,
  PhoneCall,
  User,
  ExternalLink,
  ShieldCheck,
  Lock,
  Sparkle,
} from "lucide-react";
import Nav from "../sections/Nav";
import Footer from "../sections/Footer";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { toast } from "sonner";
import { brandName } from "../contants";
import { courseService } from "@/services/course.service";
import { getMediaUrl } from "@/app/utils/getAssetsUrl";
import { staticCoursesList, staticCategories } from "./staticCoursesData";

export default function CoursesPage() {
  const router = useRouter();
  const { isAuthenticated } = useSelector((state) => state.auth);

  const [backendCourses, setBackendCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [categories, setCategories] = useState(staticCategories);
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [onlyFree, setOnlyFree] = useState(false);
  const [sortBy, setSortBy] = useState("popular");
  const [activeCourseModal, setActiveCourseModal] = useState(null);

  // Fetch courses and categories from backend
  useEffect(() => {
    let isMounted = true;

    const fetchCoursesData = async () => {
      try {
        setIsLoading(true);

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

        if (isMounted) {
          if (loadedCourses && loadedCourses.length > 0) {
            setBackendCourses(loadedCourses);

            // Construct category tabs from backend categories + course tags
            const catSet = new Set(["All"]);
            if (categoriesRes.status === "fulfilled" && categoriesRes.value) {
              const cVal = categoriesRes.value;
              const catArr = Array.isArray(cVal) ? cVal : (cVal.categories || []);
              catArr.forEach((c) => {
                if (c?.name) catSet.add(c.name);
              });
            }

            loadedCourses.forEach((c) => {
              const catName =
                c.category?.name ||
                (typeof c.category === "string" ? c.category : null);
              if (catName) catSet.add(catName);
            });

            setCategories(Array.from(catSet));
          } else {
            // No backend courses found -> fallback to static data
            setBackendCourses([]);
            setCategories(staticCategories);
          }
        }
      } catch (err) {
        console.warn("Could not load backend courses, using static fallback:", err);
        if (isMounted) {
          setBackendCourses([]);
          setCategories(staticCategories);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchCoursesData();

    return () => {
      isMounted = false;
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
          : "Self-Paced / Comprehensive",
        lessons:
          totalLectures > 0 ? `${totalLectures} Lectures` : "Full Course Content",
        tests:
          totalQuizzes > 0
            ? `${totalQuizzes} Quizzes & Tests`
            : "Assessments & Mock Tests",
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
        badge: c.isFree
          ? "Free Online"
          : discountPercent > 0
          ? `${discountPercent}% OFF`
          : c.level
          ? `${c.level.toUpperCase()}`
          : "Certified Course",
        img: c.thumbnail
          ? getMediaUrl(c.thumbnail)
          : "/images/smartLearning.png",
        description:
          c.description ||
          "Master key concepts with structured video lectures, curated notes, and interactive doubt resolution.",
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
                "Regular revision notes & downloadable PDF formula sheets",
                "Dedicated doubt clearance & discussion forum",
              ],
        sections: c.sections || [],
        whatYouWillLearn: c.whatYouWillLearn || [],
        requirements: c.requirements || [],
        instructor: c.instructor?.name || "Pramil Academy Faculty",
        instructorEmail: c.instructor?.email,
        instructorImage: c.instructor?.profileImage
          ? getMediaUrl(c.instructor.profileImage)
          : null,
        isBackend: true,
      };
    });
  }, [backendCourses]);

  // Use backend courses if available, otherwise fallback to static
  const activeCourseData = useMemo(() => {
    if (backendCourses.length > 0) {
      return normalizedBackendCourses;
    }
    return staticCoursesList;
  }, [backendCourses.length, normalizedBackendCourses]);

  // Filtering & Search
  const filteredCourses = useMemo(() => {
    return activeCourseData
      .filter((c) => {
        const matchesQuery =
          query.trim() === "" ||
          c.title?.toLowerCase().includes(query.toLowerCase()) ||
          c.target?.toLowerCase().includes(query.toLowerCase()) ||
          c.description?.toLowerCase().includes(query.toLowerCase()) ||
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

  // Handle enrollment / redirection to login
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
    <main className="bg-[#F4FDFE] text-[#0F6F7C] min-h-screen">
      <Nav />

      {/* ================= HERO SECTION ================= */}
      <section className="pt-36 pb-16 px-6 text-center relative overflow-hidden">
        {/* Soft background glow */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[360px] bg-cyan-200/35 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#178F9E]/10 text-[#0F6F7C] border border-[#178F9E]/25 mb-6">
              <Sparkles className="w-3.5 h-3.5 text-[#178F9E]" />
              ACADEMIC & COMPETITIVE EXCELLENCE • 25+ YEARS
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight text-gray-900 leading-tight">
              Explore Our <span className="text-[#178F9E]">Courses</span> & Programs
            </h1>

            <p className="max-w-2xl mx-auto text-gray-600 text-base sm:text-lg leading-relaxed mb-8">
              From foundational school programs (6th–10th) to intensive NEET & JEE
              coaching (11th–12th) — structured learning with expert faculty, regular doubt
              classes, and proven results.
            </p>
          </motion.div>

          {/* Search Box */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="max-w-2xl mx-auto bg-white rounded-2xl p-2.5 shadow-xl border border-cyan-100 flex items-center gap-3"
          >
            <div className="pl-3 text-gray-400">
              <Search className="w-5 h-5 text-[#178F9E]" />
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by class, subject (e.g. Physics, NEET, Class 10)..."
              className="flex-1 bg-transparent py-2 text-gray-900 placeholder:text-gray-400 text-sm sm:text-base outline-none"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="p-1 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 mr-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={() => {}}
              className="px-6 py-2.5 rounded-xl font-semibold bg-[#178F9E] hover:bg-[#0F6F7C] text-white text-sm transition-all shadow-md shadow-[#178F9E]/20 cursor-pointer"
            >
              Search
            </button>
          </motion.div>
        </div>
      </section>

      {/* ================= FILTER PILLS & CONTROLS ================= */}
      <section className="py-6 px-6 border-y border-cyan-100 bg-white/70 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? "bg-[#178F9E] text-white shadow-md shadow-[#178F9E]/25"
                      : "bg-[#F0F9FA] text-gray-700 hover:bg-cyan-100 hover:text-[#0F6F7C]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Quick Controls: Free Checkbox + Sort + Reset */}
          <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
            <label className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-gray-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlyFree}
                onChange={(e) => setOnlyFree(e.target.checked)}
                className="w-4 h-4 rounded text-[#178F9E] focus:ring-[#178F9E] accent-[#178F9E] cursor-pointer"
              />
              Free Series Only
            </label>

            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500 font-medium">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-1.5 rounded-lg border border-cyan-200 bg-white text-xs sm:text-sm font-medium text-gray-800 outline-none focus:border-[#178F9E] cursor-pointer"
              >
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="reviews">Most Reviewed</option>
              </select>
            </div>

            {(query || selectedCategory !== "All" || onlyFree) && (
              <button
                onClick={resetFilters}
                className="text-xs font-semibold text-[#178F9E] hover:underline whitespace-nowrap cursor-pointer"
              >
                Reset All
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ================= COURSES GRID ================= */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Active Result Summary */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-bold text-gray-900">
                  {selectedCategory === "All" ? "All Academic Programs" : selectedCategory}
                </h2>
                {backendCourses.length > 0 && (
                  <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-800">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Live Admin Courses
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                Showing {filteredCourses.length}{" "}
                {filteredCourses.length === 1 ? "course" : "courses"}
              </p>
            </div>

            <Link
              href="/admission"
              className="hidden sm:inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#178F9E] hover:text-[#0F6F7C]"
            >
              Admission Procedure <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Loading Skeleton */}
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="bg-white rounded-3xl overflow-hidden border border-cyan-100 shadow-sm animate-pulse flex flex-col justify-between"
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
          ) : filteredCourses.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-cyan-100 p-8 shadow-sm">
              <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <h3 className="text-xl font-bold text-gray-800">
                No courses match your search
              </h3>
              <p className="text-gray-500 text-sm mt-1 max-w-md mx-auto">
                We couldn't find any courses matching "{query}". Try checking your
                spelling or clearing active filters.
              </p>
              <button
                onClick={resetFilters}
                className="mt-6 px-6 py-2.5 rounded-full font-semibold bg-[#178F9E] text-white text-sm hover:bg-[#0F6F7C] transition cursor-pointer"
              >
                View All Courses
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCourses.map((course) => (
                <motion.article
                  key={course.id || course._id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-3xl overflow-hidden border border-cyan-100/90 shadow-sm hover:shadow-xl hover:border-[#178F9E]/40 transition-all flex flex-col justify-between group"
                >
                  <div>
                    {/* Thumbnail banner */}
                    <div
                      onClick={() => setActiveCourseModal(course)}
                      className="h-52 w-full overflow-hidden relative bg-cyan-50 cursor-pointer"
                    >
                      <img
                        src={course.img}
                        alt={course.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.target.src = "/images/smartLearning.png";
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                      {/* Badges on image */}
                      <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                        {course.badge && (
                          <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-[#178F9E] text-white shadow-md">
                            {course.badge}
                          </span>
                        )}
                        {course.isFree && (
                          <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-600 text-white shadow-md">
                            100% Free
                          </span>
                        )}
                        {course.discountPercent > 0 && !course.isFree && (
                          <span className="text-[11px] font-bold px-2 py-1 rounded-full bg-rose-500 text-white shadow-md">
                            {course.discountPercent}% OFF
                          </span>
                        )}
                      </div>

                      <div className="absolute bottom-3 left-4 right-4 text-white text-xs flex items-center justify-between font-medium">
                        <span className="bg-black/50 backdrop-blur-xs px-2.5 py-1 rounded-md">
                          {course.target}
                        </span>
                        <div className="flex items-center gap-1 text-amber-300 font-bold bg-black/50 backdrop-blur-xs px-2.5 py-1 rounded-md">
                          <Star className="w-3.5 h-3.5 fill-current" />
                          <span>{course.rating}</span>
                          <span className="text-gray-300 font-normal">
                            ({course.reviewsCount})
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-6">
                      <h3
                        onClick={() => setActiveCourseModal(course)}
                        className="text-xl font-bold text-gray-900 group-hover:text-[#178F9E] transition-colors leading-snug mb-2 cursor-pointer"
                      >
                        {course.title}
                      </h3>

                      <p className="text-gray-600 text-sm line-clamp-2 leading-relaxed mb-4">
                        {course.description}
                      </p>

                      {/* Instructor if present */}
                      {course.instructor && (
                        <div className="flex items-center gap-2 mb-3 text-xs text-gray-500">
                          {course.instructorImage ? (
                            <img
                              src={course.instructorImage}
                              alt={course.instructor}
                              className="w-5 h-5 rounded-full object-cover"
                            />
                          ) : (
                            <User className="w-3.5 h-3.5 text-[#178F9E]" />
                          )}
                          <span className="font-medium text-gray-700">
                            {course.instructor}
                          </span>
                        </div>
                      )}

                      {/* Subject tags */}
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {course.subjects?.slice(0, 3).map((sub, i) => (
                          <span
                            key={i}
                            className="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-[#F0F9FA] text-[#0F6F7C] border border-cyan-100"
                          >
                            {sub}
                          </span>
                        ))}
                        {course.subjects?.length > 3 && (
                          <span className="text-[11px] font-medium text-gray-400 self-center">
                            +{course.subjects.length - 3} more
                          </span>
                        )}
                      </div>

                      {/* Program stats */}
                      <div className="grid grid-cols-2 gap-2 py-3 border-y border-gray-100 text-xs text-gray-600">
                        <div className="flex items-center gap-1.5">
                          <BookOpen className="w-4 h-4 text-[#178F9E]" />
                          <span className="truncate">{course.lessons}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Award className="w-4 h-4 text-[#178F9E]" />
                          <span className="truncate">{course.tests}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-[#178F9E]" />
                          <span className="truncate">{course.duration}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Users className="w-4 h-4 text-[#178F9E]" />
                          <span className="truncate">{course.students}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="p-6 pt-0">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <span className="text-[11px] text-gray-400 block font-medium">
                          Course Fee / Access
                        </span>
                        <div className="flex items-baseline gap-2">
                          <span
                            className={`text-base font-extrabold ${
                              course.isFree ? "text-emerald-600" : "text-[#178F9E]"
                            }`}
                          >
                            {course.price}
                          </span>
                          {course.discountPrice && course.rawPrice && (
                            <span className="text-xs text-gray-400 line-through">
                              ₹{course.rawPrice}
                            </span>
                          )}
                        </div>
                      </div>

                      <button
                        onClick={() => setActiveCourseModal(course)}
                        className="text-xs font-semibold text-[#0F6F7C] hover:text-[#178F9E] flex items-center gap-1 py-1 cursor-pointer"
                      >
                        Curriculum <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setActiveCourseModal(course)}
                        className="w-full py-2.5 px-3 rounded-xl border border-cyan-200 text-[#0F6F7C] hover:bg-cyan-50 text-xs font-bold transition text-center cursor-pointer"
                      >
                        View Syllabus
                      </button>

                      <button
                        onClick={() => handleEnroll(course)}
                        className="w-full py-2.5 px-3 rounded-xl bg-[#178F9E] hover:bg-[#0F6F7C] text-white text-xs font-bold transition text-center shadow-md shadow-[#178F9E]/20 cursor-pointer flex items-center justify-center gap-1"
                      >
                        {course.isFree ? "Start Learning" : "Enroll Now"}
                      </button>
                    </div>

                    {/* Dedicated Detail Link */}
                    <div className="mt-2 text-center">
                      <Link
                        href={`/courses/${course._id || course.id}`}
                        className="text-[11px] font-medium text-gray-500 hover:text-[#178F9E] inline-flex items-center gap-1"
                      >
                        Open Course Page <ExternalLink className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ================= WHY LEARN AT VIGYAN ACADEMY ================= */}
      <section className="py-20 px-6 bg-white/70 border-y border-cyan-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-[#178F9E]">
              Academic Edge
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-3">
              Why Parents & Students Choose {brandName}
            </h2>
            <p className="text-gray-600">
              India's premier academic institution nurturing students with offline
              core subjects and high-value online learning programs.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "25+ Years Academic Legacy",
                desc: "Proven track record of mentoring top doctors, IITians, and state board rank holders.",
                icon: Award,
              },
              {
                title: "Dedicated Doubt Counters",
                desc: "Individual doubt clearance classes ensuring total conceptual clarity on every topic.",
                icon: CheckCircle2,
              },
              {
                title: "Smart Visual Classrooms",
                desc: "Audio-visual learning infrastructure with practical demonstrations and 3D visual models.",
                icon: Layers,
              },
              {
                title: "Hostel & Transport",
                desc: "AC accommodation, library study spaces, and safe GPS-enabled transportation.",
                icon: GraduationCap,
              },
            ].map((f, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-[#F8FCFD] border border-cyan-100 hover:shadow-md transition"
              >
                <div className="w-12 h-12 rounded-xl bg-[#178F9E]/10 flex items-center justify-center text-[#178F9E] mb-4">
                  <f.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= ADMISSION CTA ================= */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto bg-gradient-to-r from-cyan-900 via-[#0F6F7C] to-cyan-800 text-white rounded-3xl p-8 sm:p-14 shadow-2xl relative overflow-hidden">
          <div className="absolute -right-16 -bottom-16 w-80 h-80 bg-white/10 rounded-full blur-2xl pointer-events-none" />

          <div className="max-w-2xl relative z-10">
            <span className="text-xs uppercase font-bold tracking-widest text-cyan-300">
              New Academic Session Admissions Open
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-3 mb-4 leading-tight">
              Ready to Strengthen Your Fundamentals at {brandName}?
            </h2>
            <p className="text-cyan-100 text-sm sm:text-base leading-relaxed mb-8">
              Register online for admission, scholarship assessment tests, and batch
              counseling. Limited batch sizes ensure individual attention for every
              student.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/admission"
                className="px-8 py-3.5 rounded-full font-bold bg-[#46B7C3] hover:bg-[#389ea9] text-gray-900 transition shadow-lg shadow-black/20"
              >
                Apply for Admission
              </Link>
              <Link
                href="/contact"
                className="px-8 py-3.5 rounded-full font-bold border-2 border-white/40 hover:bg-white/10 text-white transition flex items-center gap-2"
              >
                <PhoneCall className="w-4 h-4" />
                Contact Counselors
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FAQ SECTION ================= */}
      <section className="pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#178F9E]">
              Answers
            </span>
            <h2 className="text-3xl font-bold text-gray-900 mt-2">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "How can I enroll in offline classroom courses?",
                a: "You can apply directly online through our Admission page or visit the Pramil Academy campus. Our academic counselors will guide you through batch timings, fee structures, and scholarship options.",
              },
              {
                q: "Are the Free Online Foundation courses accessible anytime?",
                a: "Yes! All free value-added courses and revision formula modules are completely accessible online at zero cost to help students strengthen their basic concepts.",
              },
              {
                q: "How are doubt-clearing sessions conducted?",
                a: "Apart from regular classroom hours, we offer daily 2-hour dedicated doubt counters where subject specialist faculties sit with students 1-on-1 to resolve homework and competitive queries.",
              },
              {
                q: "Does Pramil Academy provide hostel and transport facilities?",
                a: "Yes, we provide hygienic, secure air-conditioned hostel facilities with personalized study library spaces, along with safe GPS-enabled bus transportation across all major routes.",
              },
            ].map((faq, i) => (
              <details
                key={i}
                className="group bg-white p-5 rounded-2xl border border-cyan-100 shadow-sm cursor-pointer [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex items-center justify-between text-base font-bold text-gray-900">
                  <span>{faq.q}</span>
                  <span className="p-1 rounded-lg bg-cyan-50 text-[#178F9E] group-open:rotate-180 transition-transform">
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </summary>
                <p className="mt-3 text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ================= COURSE DETAILS MODAL ================= */}
      <AnimatePresence>
        {activeCourseModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-gray-200 max-h-[90vh] overflow-y-auto"
            >
              {/* Header */}
              <div className="flex items-start justify-between border-b pb-4 mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    {activeCourseModal.badge && (
                      <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#178F9E] text-white">
                        {activeCourseModal.badge}
                      </span>
                    )}
                    {activeCourseModal.isFree && (
                      <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-600 text-white">
                        100% Free
                      </span>
                    )}
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {activeCourseModal.title}
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">
                    {activeCourseModal.target} • {activeCourseModal.duration}
                  </p>
                </div>
                <button
                  onClick={() => setActiveCourseModal(null)}
                  className="p-1.5 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-6">
                {/* Description */}
                <p className="text-sm text-gray-600 leading-relaxed">
                  {activeCourseModal.description}
                </p>

                {/* Quick metrics */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-2xl bg-cyan-50/70 text-center">
                  <div>
                    <span className="text-xs text-gray-500">Lectures</span>
                    <p className="font-bold text-[#0F6F7C] text-sm">
                      {activeCourseModal.lessons}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500">Tests / Quizzes</span>
                    <p className="font-bold text-[#0F6F7C] text-sm">
                      {activeCourseModal.tests}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500">Rating</span>
                    <p className="font-bold text-[#0F6F7C] text-sm">
                      ★ {activeCourseModal.rating}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500">Fee / Access</span>
                    <p className="font-bold text-[#178F9E] text-sm">
                      {activeCourseModal.price}
                    </p>
                  </div>
                </div>

                {/* Instructor */}
                {activeCourseModal.instructor && (
                  <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {activeCourseModal.instructorImage ? (
                        <img
                          src={activeCourseModal.instructorImage}
                          alt={activeCourseModal.instructor}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-[#178F9E]/15 text-[#178F9E] flex items-center justify-center font-bold">
                          {activeCourseModal.instructor.charAt(0)}
                        </div>
                      )}
                      <div>
                        <span className="text-[11px] text-gray-400 block font-medium">
                          Instructor
                        </span>
                        <span className="text-sm font-bold text-gray-800">
                          {activeCourseModal.instructor}
                        </span>
                      </div>
                    </div>
                    <span className="text-xs text-gray-500">Faculty Specialist</span>
                  </div>
                )}

                {/* Sections / Curriculum breakdown */}
                {activeCourseModal.sections && activeCourseModal.sections.length > 0 ? (
                  <div>
                    <h4 className="text-base font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-[#178F9E]" />
                      Course Sections & Lessons ({activeCourseModal.sections.length} Modules)
                    </h4>
                    <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                      {activeCourseModal.sections.map((section, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-xl bg-slate-50 border border-slate-200"
                        >
                          <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-gray-800">
                            <span>
                              {idx + 1}. {section.title}
                            </span>
                            <span className="text-[11px] text-gray-500 font-normal">
                              {section.lessons?.length || 0} lessons
                            </span>
                          </div>
                          {section.lessons && section.lessons.length > 0 && (
                            <ul className="mt-2 space-y-1 text-xs text-gray-600 pl-3 border-l-2 border-cyan-200">
                              {section.lessons.slice(0, 4).map((l, lIdx) => (
                                <li key={lIdx} className="truncate">
                                  • {l.title} {l.duration ? `(${l.duration}m)` : ""}
                                </li>
                              ))}
                              {section.lessons.length > 4 && (
                                <li className="text-[11px] text-[#178F9E]">
                                  +{section.lessons.length - 4} more lessons
                                </li>
                              )}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div>
                    <h4 className="text-base font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-[#178F9E]" />
                      Program Highlights & Curriculum
                    </h4>
                    <ul className="space-y-2.5">
                      {activeCourseModal.curriculum?.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700"
                        >
                          <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Modal Action footer */}
                <div className="border-t pt-5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setActiveCourseModal(null)}
                      className="px-4 py-2.5 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-100 text-xs font-semibold cursor-pointer"
                    >
                      Close
                    </button>
                    <Link
                      href={`/courses/${activeCourseModal._id || activeCourseModal.id}`}
                      className="px-4 py-2.5 rounded-xl border border-cyan-200 text-[#0F6F7C] hover:bg-cyan-50 text-xs font-semibold inline-flex items-center gap-1.5"
                    >
                      Full Page <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <button
                    onClick={() => {
                      const c = activeCourseModal;
                      setActiveCourseModal(null);
                      handleEnroll(c);
                    }}
                    className="px-6 py-2.5 rounded-xl bg-[#178F9E] hover:bg-[#0F6F7C] text-white text-xs font-bold transition shadow-lg shadow-[#178F9E]/25 cursor-pointer flex items-center gap-1.5"
                  >
                    {activeCourseModal.isFree ? "Start Free Course" : "Enroll Now"}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </main>
  );
}
