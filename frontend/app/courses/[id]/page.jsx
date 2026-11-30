"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import Link from "next/link";
import {
  Star,
  Clock,
  BookOpen,
  Award,
  Users,
  CheckCircle2,
  ChevronRight,
  ArrowLeft,
  Share2,
  Check,
  PlayCircle,
  FileText,
  HelpCircle,
  ShieldCheck,
  User,
  Sparkles,
  Lock,
} from "lucide-react";
import { toast } from "sonner";
import Nav from "../../sections/Nav";
import Footer from "../../sections/Footer";
import { courseService } from "@/services/course.service";
import { getMediaUrl } from "@/app/utils/getAssetsUrl";
import { staticCoursesList } from "../staticCoursesData";

export default function CourseDetailPage() {
  const params = useParams();
  const id = params?.id;
  const router = useRouter();
  const { isAuthenticated } = useSelector((state) => state.auth);

  const [course, setCourse] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [openSections, setOpenSections] = useState({ 0: true });

  useEffect(() => {
    let isMounted = true;

    const loadCourse = async () => {
      if (!id) return;

      setIsLoading(true);

      // Check if id corresponds to one of the static courses
      const staticMatch = staticCoursesList.find(
        (c) => String(c.id) === String(id) || String(c.title).toLowerCase().includes(String(id).toLowerCase())
      );

      try {
        // Try fetching by ID from backend
        let backendDoc = null;
        try {
          const res = await courseService.getCourseById(id);
          backendDoc = res?.course || res;
        } catch (e1) {
          // If not found by ID, try fetching by slug
          try {
            const resSlug = await courseService.getCourseBySlug(id);
            backendDoc = resSlug?.course || resSlug;
          } catch (e2) {
            backendDoc = null;
          }
        }

        if (isMounted) {
          if (backendDoc && (backendDoc._id || backendDoc.title)) {
            const totalLectures =
              backendDoc.sections?.reduce(
                (acc, s) => acc + (s.lessons?.length || 0),
                0
              ) || 0;
            const totalQuizzes =
              backendDoc.sections?.reduce(
                (acc, s) => acc + (s.quizzes?.length || 0),
                0
              ) || 0;
            const durationHours = backendDoc.totalDuration
              ? Math.round(backendDoc.totalDuration / 60)
              : null;

            const discountPercent =
              backendDoc.price &&
              backendDoc.discountPrice &&
              backendDoc.price > backendDoc.discountPrice
                ? Math.round(
                    ((backendDoc.price - backendDoc.discountPrice) /
                      backendDoc.price) *
                      100
                  )
                : 0;

            const categoryName =
              backendDoc.category?.name ||
              (typeof backendDoc.category === "string"
                ? backendDoc.category
                : "Academic Program");

            setCourse({
              id: backendDoc._id,
              _id: backendDoc._id,
              slug: backendDoc.slug || backendDoc._id,
              title: backendDoc.title,
              category: categoryName,
              target:
                backendDoc.target ||
                (backendDoc.level
                  ? `${
                      backendDoc.level.charAt(0).toUpperCase() +
                      backendDoc.level.slice(1)
                    } Level`
                  : "All Students"),
              duration: durationHours
                ? `${durationHours} Hours Online`
                : "Self-Paced / Comprehensive",
              lessons:
                totalLectures > 0
                  ? `${totalLectures} Lectures`
                  : "Full Course Content",
              tests:
                totalQuizzes > 0
                  ? `${totalQuizzes} Quizzes & Tests`
                  : "Comprehensive Mock Tests",
              rating:
                typeof backendDoc.rating === "object"
                  ? backendDoc.rating?.average || 4.9
                  : backendDoc.rating || 4.9,
              reviewsCount:
                typeof backendDoc.rating === "object"
                  ? backendDoc.rating?.count || 120
                  : backendDoc.reviewsCount || 120,
              students: backendDoc.enrolledUsers?.length
                ? `${backendDoc.enrolledUsers.length}+ Enrolled`
                : "Admission Open",
              price: backendDoc.isFree
                ? "100% Free"
                : backendDoc.discountPrice
                ? `₹${backendDoc.discountPrice}`
                : backendDoc.price
                ? `₹${backendDoc.price}`
                : "Admission Open",
              rawPrice: backendDoc.price,
              discountPrice: backendDoc.discountPrice,
              discountPercent,
              isFree: Boolean(backendDoc.isFree || backendDoc.price === 0),
              badge: backendDoc.isFree
                ? "Free Online"
                : discountPercent > 0
                ? `${discountPercent}% OFF`
                : backendDoc.level
                ? `${backendDoc.level.toUpperCase()}`
                : "Certified Course",
              img: backendDoc.thumbnail
                ? getMediaUrl(backendDoc.thumbnail)
                : "/images/smartLearning.png",
              description:
                backendDoc.description ||
                "Comprehensive structured learning program designed by experienced faculties.",
              curriculum:
                backendDoc.sections && backendDoc.sections.length > 0
                  ? backendDoc.sections.map(
                      (s) =>
                        `${s.title}${
                          s.lessons?.length
                            ? ` (${s.lessons.length} lessons)`
                            : ""
                        }`
                    )
                  : backendDoc.whatYouWillLearn || [],
              sections: backendDoc.sections || [],
              whatYouWillLearn: backendDoc.whatYouWillLearn || [],
              requirements: backendDoc.requirements || [
                "Basic understanding of school level fundamentals",
                "Dedication to regular self-study and assignments",
              ],
              instructor:
                backendDoc.instructor?.name || "Pramil Academy Faculty",
              instructorEmail: backendDoc.instructor?.email,
              instructorImage: backendDoc.instructor?.profileImage
                ? getMediaUrl(backendDoc.instructor.profileImage)
                : null,
              isBackend: true,
            });
          } else if (staticMatch) {
            setCourse(staticMatch);
          } else {
            setCourse(null);
          }
        }
      } catch (err) {
        if (isMounted) {
          if (staticMatch) {
            setCourse(staticMatch);
          } else {
            setCourse(null);
          }
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadCourse();

    return () => {
      isMounted = false;
    };
  }, [id]);

  const toggleSection = (idx) => {
    setOpenSections((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href).then(() => {
        toast.success("Course link copied to clipboard!");
      });
    }
  };

  const handleEnroll = () => {
    if (!isAuthenticated) {
      toast.info("Please login or sign up to enroll in this course");
      const currentPath = `/courses/${course?._id || course?.id || id}`;
      router.push(`/user/login?redirect=${encodeURIComponent(currentPath)}`);
      return;
    }

    if (course?.isBackend) {
      router.push(`/user/courses/${course._id}/${course.slug}`);
    } else {
      router.push("/admission");
    }
  };

  if (isLoading) {
    return (
      <main className="bg-[#F4FDFE] text-[#0F6F7C] min-h-screen">
        <Nav />
        <div className="pt-36 pb-20 max-w-7xl mx-auto px-6">
          <div className="animate-pulse space-y-6">
            <div className="h-6 bg-slate-200 rounded w-48" />
            <div className="h-10 bg-slate-200 rounded w-3/4" />
            <div className="h-4 bg-slate-100 rounded w-1/2" />
            <div className="grid lg:grid-cols-3 gap-8 mt-10">
              <div className="lg:col-span-2 space-y-4">
                <div className="h-72 bg-slate-200 rounded-3xl" />
                <div className="h-32 bg-slate-100 rounded-2xl" />
              </div>
              <div className="h-96 bg-slate-200 rounded-3xl" />
            </div>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  if (!course) {
    return (
      <main className="bg-[#F4FDFE] text-[#0F6F7C] min-h-screen">
        <Nav />
        <div className="pt-40 pb-24 max-w-3xl mx-auto px-6 text-center">
          <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Course Not Found
          </h1>
          <p className="text-gray-600 mb-8">
            The course you are looking for does not exist or may have been moved.
          </p>
          <Link
            href="/courses"
            className="px-6 py-3 rounded-xl bg-[#178F9E] text-white font-semibold hover:bg-[#0F6F7C] transition"
          >
            Browse All Courses
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="bg-[#F4FDFE] text-[#0F6F7C] min-h-screen">
      <Nav />

      {/* ================= HEADER HERO ================= */}
      <section className="pt-32 pb-12 px-6 bg-gradient-to-b from-white to-[#F4FDFE] border-b border-cyan-100">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-[#178F9E]">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 text-gray-400" />
            <Link href="/courses" className="hover:text-[#178F9E]">
              Courses
            </Link>
            <ChevronRight className="w-4 h-4 text-gray-400" />
            <span className="text-gray-900 font-medium truncate max-w-xs">
              {course.title}
            </span>
          </div>

          <div className="grid lg:grid-cols-3 gap-10 items-start">
            {/* Left Header info */}
            <div className="lg:col-span-2">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#178F9E] text-white">
                  {course.badge || course.category}
                </span>
                {course.isFree ? (
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-600 text-white">
                    100% Free
                  </span>
                ) : course.discountPercent > 0 ? (
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-rose-500 text-white">
                    {course.discountPercent}% OFF
                  </span>
                ) : null}
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-cyan-100 text-[#0F6F7C]">
                  {course.target}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                {course.title}
              </h1>

              <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-6">
                {course.description}
              </p>

              {/* Course Meta Info */}
              <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs sm:text-sm text-gray-600 mb-6">
                <div className="flex items-center gap-1.5 font-bold text-amber-500 bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-200">
                  <Star className="w-4 h-4 fill-current" />
                  <span>{course.rating}</span>
                  <span className="text-gray-500 font-normal">
                    ({course.reviewsCount} reviews)
                  </span>
                </div>

                <div className="flex items-center gap-1.5 font-medium">
                  <Users className="w-4 h-4 text-[#178F9E]" />
                  <span>{course.students}</span>
                </div>

                <div className="flex items-center gap-1.5 font-medium">
                  <Clock className="w-4 h-4 text-[#178F9E]" />
                  <span>{course.duration}</span>
                </div>

                <div className="flex items-center gap-1.5 font-medium">
                  <BookOpen className="w-4 h-4 text-[#178F9E]" />
                  <span>{course.lessons}</span>
                </div>
              </div>

              {/* Instructor info banner */}
              {course.instructor && (
                <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-cyan-100 max-w-md shadow-xs">
                  {course.instructorImage ? (
                    <img
                      src={course.instructorImage}
                      alt={course.instructor}
                      className="w-11 h-11 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-11 h-11 rounded-full bg-[#178F9E]/15 text-[#178F9E] flex items-center justify-center font-bold text-base">
                      {course.instructor.charAt(0)}
                    </div>
                  )}
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold block">
                      Course Faculty
                    </span>
                    <span className="text-sm font-bold text-gray-900">
                      {course.instructor}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Right Card (Mobile / Desktop) */}
            <div className="bg-white rounded-3xl p-6 border border-cyan-100 shadow-xl lg:sticky lg:top-28">
              <div className="relative h-48 w-full rounded-2xl overflow-hidden mb-6 bg-cyan-50">
                <img
                  src={course.img}
                  alt={course.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = "/images/smartLearning.png";
                  }}
                />
              </div>

              <div className="mb-6">
                <span className="text-xs text-gray-400 block font-medium">
                  Enrollment Fee
                </span>
                <div className="flex items-baseline gap-3">
                  <span
                    className={`text-3xl font-extrabold ${
                      course.isFree ? "text-emerald-600" : "text-[#178F9E]"
                    }`}
                  >
                    {course.price}
                  </span>
                  {course.discountPrice && course.rawPrice && (
                    <span className="text-base text-gray-400 line-through">
                      ₹{course.rawPrice}
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <button
                  onClick={handleEnroll}
                  className="w-full py-3.5 px-4 rounded-2xl bg-[#178F9E] hover:bg-[#0F6F7C] text-white font-bold text-sm transition shadow-lg shadow-[#178F9E]/25 cursor-pointer flex items-center justify-center gap-2"
                >
                  {course.isFree ? "Start Learning Free" : "Enroll in Course"}
                </button>

                <button
                  onClick={handleShare}
                  className="w-full py-2.5 px-4 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-semibold transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" /> Share this Course
                </button>
              </div>

              <div className="border-t border-gray-100 pt-5 space-y-2.5 text-xs text-gray-600">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Full syllabus & lesson access</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Regular doubt solving & mentorship</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Comprehensive practice tests & notes</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#178F9E] shrink-0" />
                  <span>25+ Years Legacy of Academic Excellence</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= COURSE DETAILS & CURRICULUM ================= */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-12">
            {/* What you'll learn */}
            {(course.whatYouWillLearn?.length > 0 ||
              course.curriculum?.length > 0) && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cyan-100 shadow-sm">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#178F9E]" />
                  What You Will Learn
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {(course.whatYouWillLearn?.length > 0
                    ? course.whatYouWillLearn
                    : course.curriculum
                  ).map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-sm text-gray-700">
                      <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Course Content / Sections */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cyan-100 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                    Course Curriculum
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 mt-1">
                    {course.sections?.length > 0
                      ? `${course.sections.length} Sections • ${course.lessons}`
                      : "Detailed Academic Modules"}
                  </p>
                </div>
              </div>

              {course.sections && course.sections.length > 0 ? (
                <div className="space-y-3">
                  {course.sections.map((section, idx) => {
                    const isOpen = openSections[idx];
                    return (
                      <div
                        key={idx}
                        className="rounded-2xl border border-gray-200 overflow-hidden"
                      >
                        <button
                          onClick={() => toggleSection(idx)}
                          className="w-full p-4 sm:p-5 bg-gray-50 hover:bg-gray-100/70 transition flex items-center justify-between text-left cursor-pointer"
                        >
                          <div>
                            <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider block">
                              Section {idx + 1}
                            </span>
                            <span className="text-sm sm:text-base font-bold text-gray-900">
                              {section.title}
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-xs text-gray-500">
                              {section.lessons?.length || 0} lectures
                            </span>
                            <ChevronRight
                              className={`w-4 h-4 text-gray-500 transition-transform ${
                                isOpen ? "rotate-90" : ""
                              }`}
                            />
                          </div>
                        </button>

                        {isOpen && (
                          <div className="p-4 sm:p-5 bg-white border-t border-gray-100 space-y-3">
                            {section.description && (
                              <p className="text-xs sm:text-sm text-gray-500 mb-3">
                                {section.description}
                              </p>
                            )}
                            {section.lessons && section.lessons.length > 0 ? (
                              <ul className="space-y-2">
                                {section.lessons.map((lesson, lIdx) => (
                                  <li
                                    key={lIdx}
                                    className="flex items-center justify-between text-xs sm:text-sm p-2.5 rounded-xl hover:bg-gray-50"
                                  >
                                    <div className="flex items-center gap-3">
                                      <PlayCircle className="w-4 h-4 text-[#178F9E]" />
                                      <span className="font-medium text-gray-800">
                                        {lesson.title}
                                      </span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      {lesson.duration && (
                                        <span className="text-xs text-gray-400">
                                          {lesson.duration} min
                                        </span>
                                      )}
                                      {lesson.isFree ? (
                                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                                          Preview
                                        </span>
                                      ) : (
                                        <Lock className="w-3.5 h-3.5 text-gray-400" />
                                      )}
                                    </div>
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              <p className="text-xs text-gray-400 italic">
                                Lectures will be unlocked upon batch start.
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-3">
                  {course.curriculum?.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-gray-50 border border-gray-200 flex items-start gap-3"
                    >
                      <BookOpen className="w-4 h-4 text-[#178F9E] shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-sm font-bold text-gray-900">{item}</h4>
                        <p className="text-xs text-gray-500 mt-0.5">
                          In-depth theory lectures, DPP problem sheets, and unit evaluations.
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Requirements */}
            {course.requirements && course.requirements.length > 0 && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cyan-100 shadow-sm">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
                  Prerequisites & Requirements
                </h3>
                <ul className="space-y-2">
                  {course.requirements.map((req, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-gray-700"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-[#178F9E] mt-2 shrink-0" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
