"use client";

import React, { useEffect, useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import Link from "next/link";
import Image from "next/image";
import {
  Star,
  Clock,
  BookOpen,
  Award,
  Users,
  CheckCircle,
  ChevronRight,
  ArrowRight,
  Share2,
  Check,
  PlayCircle,
  FileText,
  Shield,
  ShieldCheck,
  Sparkles,
  Lock,
  Layers,
  Globe,
  Calendar,
  Download,
  Smartphone,
  Zap,
  Info,
  Eye,
} from "lucide-react";
import { toast } from "sonner";
import Nav from "../../sections/Nav";
import Footer from "../../sections/Footer";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { VideoPlayer } from "@/components/videoPlayer";
import { courseService } from "@/services/course.service";
import { getMediaUrl } from "@/app/utils/getAssetsUrl";
import { staticCoursesList } from "../staticCoursesData";

export default function CourseDetailPage() {
  const params = useParams();
  const id = params?.id;
  const router = useRouter();

  const { isAuthenticated } = useSelector((state) => state.auth);
  const { settings } = useSelector((state) => state.appSettings);

  const [course, setCourse] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [openSections, setOpenSections] = useState([]);
  const [previewVideoUrl, setPreviewVideoUrl] = useState("");
  const [activePreviewTitle, setActivePreviewTitle] = useState("");
  const [activeTab, setActiveTab] = useState("overview");

  const videoPlayerRef = useRef(null);
  const currencySymbol = settings?.currency?.symbol || "₹";

  useEffect(() => {
    let isMounted = true;

    const loadCourse = async () => {
      if (!id) return;
      setIsLoading(true);

      const staticMatch = staticCoursesList.find(
        (c) =>
          String(c.id) === String(id) ||
          String(c.title).toLowerCase().includes(String(id).toLowerCase())
      );

      try {
        let backendDoc = null;
        try {
          const res = await courseService.getCourseById(id);
          backendDoc = res?.course || res;
        } catch {
          try {
            const resSlug = await courseService.getCourseBySlug(id);
            backendDoc = resSlug?.course || resSlug;
          } catch {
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
            const durationMinutes = backendDoc.totalDuration || 0;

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
                : "Development");

            setCourse({
              id: backendDoc._id,
              _id: backendDoc._id,
              slug: backendDoc.slug || backendDoc._id,
              title: backendDoc.title,
              category: categoryName,
              level: backendDoc.level || "All Levels",
              language: backendDoc.language || "English",
              target:
                backendDoc.target ||
                (backendDoc.level
                  ? `${backendDoc.level.toUpperCase()} LEVEL`
                  : "ALL LEARNERS"),
              totalDuration: durationMinutes,
              totalLectures,
              totalQuizzes,
              rating:
                typeof backendDoc.rating === "object"
                  ? backendDoc.rating?.average || 5.0
                  : backendDoc.rating || 5.0,
              reviewsCount:
                typeof backendDoc.rating === "object"
                  ? backendDoc.rating?.count || 0
                  : backendDoc.reviewsCount || 0,
              enrolledCount: backendDoc.enrolledUsers?.length || 0,
              isFree: Boolean(backendDoc.isFree || backendDoc.price === 0),
              price: backendDoc.price,
              discountPrice: backendDoc.discountPrice,
              discountPercent,
              thumbnail: backendDoc.thumbnail,
              introVideo: backendDoc.introVideo,
              description:
                backendDoc.description ||
                "Comprehensive structured learning program designed by experienced faculties.",
              sections: backendDoc.sections || [],
              whatYouWillLearn: backendDoc.whatYouWillLearn || [],
              requirements: backendDoc.requirements || [
                "Basic computer literacy and foundational domain curiosity",
                "Dedication to regular self-paced lectures and coding exercises",
              ],
              instructor: backendDoc.instructor || {
                name: "Pramil Academy Faculty",
                title: "Distinguished Technical Educator",
                bio: "Devoted to conceptual clarity, rigorous pedagogical structure, and empowering students to achieve mastery.",
              },
              certificateEnabled: Boolean(backendDoc.certificateEnabled !== false),
              tags: backendDoc.tags || [],
              updatedAt: backendDoc.updatedAt || backendDoc.createdAt || Date.now(),
              isBackend: true,
            });

            // Auto-open first section
            if (backendDoc.sections?.length > 0) {
              setOpenSections([backendDoc.sections[0]._id]);
            }

            // Fetch course reviews
            try {
              const revRes = await courseService.getCourseReviews(backendDoc._id);
              if (revRes?.reviews) {
                setReviews(revRes.reviews);
              }
            } catch {
              setReviews([]);
            }
          } else if (staticMatch) {
            setCourse({
              id: staticMatch.id,
              _id: staticMatch.id,
              slug: staticMatch.slug || staticMatch.id,
              title: staticMatch.title,
              category: staticMatch.category || "Foundation",
              level: staticMatch.target || "All Levels",
              language: "English",
              totalDuration: 1200,
              totalLectures: 24,
              rating: staticMatch.rating || 4.9,
              reviewsCount: staticMatch.reviewsCount || 85,
              enrolledCount: 120,
              isFree: staticMatch.isFree || false,
              price: staticMatch.rawPrice || 0,
              discountPrice: staticMatch.discountPrice,
              discountPercent: staticMatch.discountPercent || 0,
              thumbnail: staticMatch.img,
              description: staticMatch.description,
              sections: (staticMatch.curriculum || []).map((item, idx) => ({
                _id: `sec_${idx}`,
                title: item,
                lessons: [
                  {
                    _id: `les_${idx}_1`,
                    title: `Introduction to ${item}`,
                    duration: 45,
                    isFree: idx === 0,
                    videoUrl: "",
                  },
                  {
                    _id: `les_${idx}_2`,
                    title: `Applied Core Topics: ${item}`,
                    duration: 60,
                    isFree: false,
                    videoUrl: "",
                  },
                ],
              })),
              whatYouWillLearn: staticMatch.whatYouWillLearn || staticMatch.curriculum || [],
              requirements: staticMatch.requirements || [
                "Basic understanding of school level fundamentals",
                "Dedication to regular self-study and assignments",
              ],
              instructor: {
                name: staticMatch.instructor || "Pramil Academy Faculty",
                title: "Distinguished Academic Mentor",
                bio: "Devoted to conceptual clarity and student success.",
              },
              certificateEnabled: true,
              tags: ["Foundation", "Excellence", "Exam Prep"],
              updatedAt: Date.now(),
              isBackend: false,
            });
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

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href).then(() => {
        toast.success("Course link copied to clipboard!");
      });
    }
  };

  const handleEnroll = () => {
    if (!isAuthenticated) {
      toast.info("Please login or register to enroll in this course");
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

  const handleLessonClick = (lesson) => {
    if (lesson.isFree) {
      setPreviewVideoUrl(lesson.videoUrl);
      setActivePreviewTitle(lesson.title);

      if (videoPlayerRef.current) {
        videoPlayerRef.current.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }
    } else {
      toast.info("This lesson is reserved for enrolled students. Please sign in or enroll.");
    }
  };

  const toggleAllSections = () => {
    if (!course?.sections) return;
    if (openSections.length === course.sections.length) {
      setOpenSections([]);
    } else {
      setOpenSections(course.sections.map((s) => s._id));
    }
  };

  const renderStars = (rating = 0) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating)
            ? "text-neutral-100 fill-neutral-100"
            : "text-neutral-600"
        }`}
      />
    ));
  };

  const formatDuration = (minutes = 0) => {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    if (h && m) return `${h}h ${m}m`;
    if (h) return `${h}h`;
    return `${m}m`;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#090B0C] flex flex-col items-center justify-center text-white">
        <Nav />
        <div className="relative w-16 h-16 my-auto">
          <div className="absolute inset-0 rounded-full border-2 border-white/10 border-t-white animate-spin"></div>
          <div className="absolute inset-2 rounded-full border-2 border-white/5 border-b-white/80 animate-spin [animation-duration:1.5s]"></div>
        </div>
        <p className="mt-6 text-xs uppercase tracking-widest text-neutral-400 font-mono mb-auto">
          Loading Course Specifications...
        </p>
        <Footer />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-[#090B0C] flex flex-col justify-between text-white">
        <Nav />
        <div className="py-32 px-4 max-w-md mx-auto text-center">
          <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4 text-neutral-300">
            <BookOpen className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">
            Course Not Found
          </h1>
          <p className="text-sm text-neutral-400 mb-8">
            The course you are looking for does not exist or may have been unlisted.
          </p>
          <Button
            onClick={() => router.push("/courses")}
            className="w-full bg-white text-black hover:bg-neutral-200 font-medium font-mono text-xs uppercase tracking-wider py-3 rounded-xl"
          >
            Browse All Courses
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  const sections = course.sections || [];
  const totalLessons =
    course.totalLectures ||
    sections.reduce((sum, s) => sum + (s.lessons?.length || 0), 0);

  const totalFreeLessons = sections.reduce(
    (acc, section) =>
      acc + (section.lessons?.filter((l) => l.isFree)?.length || 0),
    0
  );

  const hasDiscount =
    course.discountPrice &&
    course.price &&
    course.discountPrice < course.price;

  const currentVideoUrl =
    previewVideoUrl ||
    course.introVideo ||
    sections.flatMap((s) => s.lessons || []).find((l) => l.isFree)?.videoUrl;

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-neutral-900 font-sans selection:bg-neutral-900 selection:text-white">
      <Nav />

      {/* ========================================================================= */}
      {/* LUXURY MONOCHROME HERO SECTION */}
      {/* ========================================================================= */}
      <section className="relative bg-[#090B0C] text-white pt-28 pb-14 md:pb-20 overflow-hidden border-b border-white/10">
        {/* Subtle Geometric Ambient Grid Overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            maskImage:
              "radial-gradient(ellipse 80% 60% at 50% 25%, black 40%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 60% at 50% 25%, black 40%, transparent 100%)",
          }}
        />

        {/* Ambient Radial Spotlight */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-white/[0.03] rounded-full blur-[140px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb & Top Bar */}
          <div className="flex items-center justify-between gap-4 mb-8 text-xs font-mono uppercase tracking-widest text-neutral-400">
            <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3 w-3 text-neutral-600 shrink-0" />
              <Link href="/courses" className="hover:text-white transition-colors">
                Courses
              </Link>
              <ChevronRight className="h-3 w-3 text-neutral-600 shrink-0" />
              <span className="text-neutral-200 truncate max-w-[200px] sm:max-w-xs">
                {course.title}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={handleShare}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-neutral-300 hover:text-white hover:bg-white/10 transition-all text-xs font-mono uppercase tracking-wider cursor-pointer"
                title="Share Course"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Share</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Content Flank */}
            <div className="lg:col-span-7 space-y-6">
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-white/10 border border-white/15 text-white">
                  <Layers className="h-3 w-3" />
                  {course.level}
                </span>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-white/5 border border-white/10 text-neutral-300">
                  <Globe className="h-3 w-3" />
                  {course.language}
                </span>

                {course.isFree ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-white text-black font-semibold">
                    100% Free
                  </span>
                ) : hasDiscount ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-white text-black font-semibold">
                    Save {course.discountPercent}%
                  </span>
                ) : null}

                {totalFreeLessons > 0 && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-white/5 border border-white/10 text-neutral-200">
                    <Eye className="h-3 w-3 text-white" />
                    {totalFreeLessons} Free Previews
                  </span>
                )}

                {course.certificateEnabled && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-white/5 border border-white/10 text-neutral-300">
                    <Award className="h-3 w-3" />
                    Verified Certificate
                  </span>
                )}
              </div>

              {/* Course Title & High-Contrast Typography */}
              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.12]">
                  {course.title}
                </h1>
                <p className="mt-4 text-base sm:text-lg text-neutral-300 font-normal leading-relaxed max-w-2xl">
                  {course.description}
                </p>
              </div>

              {/* Course Metrics Ribbon */}
              <div className="flex flex-wrap items-center gap-6 pt-2 text-sm text-neutral-400 font-mono border-t border-white/10">
                <div className="flex items-center gap-2">
                  <div className="flex items-center">
                    {renderStars(course.rating)}
                  </div>
                  <span className="font-bold text-white text-base">
                    {(course.rating || 5.0).toFixed(1)}
                  </span>
                  <span className="text-neutral-500">
                    ({course.reviewsCount})
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-neutral-400" />
                  <span>
                    {(course.enrolledCount || 0).toLocaleString()} learners
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-neutral-400" />
                  <span>{formatDuration(course.totalDuration || 0)}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-neutral-400" />
                  <span>
                    Updated{" "}
                    {new Date(course.updatedAt).toLocaleDateString("en-US", {
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </div>
              </div>

              {/* Instructor Lead Byline */}
              {course.instructor && (
                <div className="flex items-center gap-3 pt-2">
                  <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-sm font-semibold text-white uppercase font-mono">
                    {course.instructor.name
                      ? course.instructor.name.charAt(0)
                      : "F"}
                  </div>
                  <div>
                    <div className="text-xs uppercase font-mono tracking-wider text-neutral-400">
                      Course Faculty
                    </div>
                    <div className="text-sm font-medium text-white">
                      {course.instructor.name}
                      {course.instructor.title && (
                        <span className="text-neutral-400 font-normal ml-2">
                          · {course.instructor.title}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right Media Preview Flank */}
            <div className="lg:col-span-5" ref={videoPlayerRef}>
              <div className="relative rounded-2xl overflow-hidden bg-neutral-900 border border-white/15 shadow-2xl shadow-black/80 group">
                {currentVideoUrl ? (
                  <div className="relative aspect-video bg-black">
                    <VideoPlayer
                      url={getMediaUrl(currentVideoUrl)}
                      title={activePreviewTitle || course.title}
                      className="w-full h-full object-cover"
                    />
                    {activePreviewTitle && (
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-20">
                        <span className="px-2.5 py-1 rounded-md text-[11px] font-mono uppercase tracking-wider bg-black/75 backdrop-blur-md text-white border border-white/20">
                          Now Playing: {activePreviewTitle}
                        </span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="relative aspect-video">
                    {course.thumbnail ? (
                      <Image
                        unoptimized
                        fill
                        src={getMediaUrl(course.thumbnail)}
                        alt={course.title}
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-neutral-800 to-neutral-950 flex items-center justify-center">
                        <BookOpen className="h-12 w-12 text-neutral-600" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                    {/* Central Play Trigger Button */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                      <button
                        onClick={() => {
                          const firstFree = sections
                            .flatMap((s) => s.lessons || [])
                            .find((l) => l.isFree);

                          if (firstFree) {
                            setPreviewVideoUrl(firstFree.videoUrl);
                            setActivePreviewTitle(firstFree.title);
                          } else {
                            handleEnroll();
                          }
                        }}
                        className="h-16 w-16 rounded-full bg-white text-black hover:bg-neutral-200 transition-all transform hover:scale-110 flex items-center justify-center shadow-xl mb-3 cursor-pointer"
                        aria-label="Preview Course"
                      >
                        <PlayCircle className="h-8 w-8 ml-0.5" />
                      </button>
                      <span className="text-xs font-mono uppercase tracking-widest text-neutral-200 font-semibold drop-shadow">
                        Watch Curriculum Preview
                      </span>
                    </div>
                  </div>
                )}

                {/* Bottom Media Bar */}
                <div className="p-4 bg-neutral-950/90 border-t border-white/10 flex items-center justify-between text-xs font-mono text-neutral-400">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-3.5 w-3.5 text-white" />
                    <span>HD 1080p Studio Architecture</span>
                  </div>
                  <span>Full Lifetime Access</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* STICKY LUXURY SUB-NAV BAR */}
      {/* ========================================================================= */}
      <div className="sticky top-16 z-30 bg-[#FAF9F6]/90 backdrop-blur-xl border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <nav className="flex space-x-8 text-sm font-medium">
              {[
                { id: "overview", label: "Overview" },
                { id: "curriculum", label: "Curriculum" },
                { id: "requirements", label: "Prerequisites" },
                { id: "instructor", label: "Instructor" },
                { id: "reviews", label: "Student Reviews" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    const el = document.getElementById(tab.id);
                    if (el) {
                      el.scrollIntoView({ behavior: "smooth", block: "start" });
                    }
                  }}
                  className={`relative py-4 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                    activeTab === tab.id
                      ? "text-black font-bold"
                      : "text-neutral-500 hover:text-black"
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-black" />
                  )}
                </button>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-4">
              <span className="text-xs font-mono text-neutral-500 uppercase">
                Admission Open
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MAIN BODY: CURRICULUM, OVERVIEW & STICKY CHECKOUT SIDEBAR */}
      {/* ========================================================================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Main Course Content Flank (8 Cols) */}
          <div className="lg:col-span-8 space-y-12">
            {/* Overview / What You'll Learn Section */}
            <section
              id="overview"
              className="scroll-mt-36 p-8 rounded-2xl bg-white border border-neutral-200 shadow-sm"
            >
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-neutral-100">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-neutral-900 text-white flex items-center justify-center font-mono text-xs">
                    ✓
                  </div>
                  <h2 className="text-xl font-bold tracking-tight text-neutral-950">
                    What You Will Master
                  </h2>
                </div>
                <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
                  {course.whatYouWillLearn?.length || 0} Core Objectives
                </span>
              </div>

              {course.whatYouWillLearn && course.whatYouWillLearn.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {course.whatYouWillLearn.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-neutral-50/80 border border-neutral-100/80 hover:border-neutral-300 transition-colors"
                    >
                      <div className="mt-0.5 w-5 h-5 rounded-full bg-neutral-950 text-white flex items-center justify-center shrink-0">
                        <Check className="h-3 w-3 stroke-[3]" />
                      </div>
                      <span className="text-sm text-neutral-700 leading-relaxed font-normal">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-neutral-500">
                  Comprehensive syllabus modules covering core principles and applied development.
                </p>
              )}
            </section>

            {/* Course Curriculum Syllabus Section */}
            <section
              id="curriculum"
              className="scroll-mt-36 p-8 rounded-2xl bg-white border border-neutral-200 shadow-sm"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-neutral-100">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-neutral-900 text-white flex items-center justify-center font-mono text-xs">
                      <BookOpen className="h-4 w-4" />
                    </div>
                    <h2 className="text-xl font-bold tracking-tight text-neutral-950">
                      Curriculum Syllabus
                    </h2>
                  </div>
                  <p className="mt-1 text-xs font-mono text-neutral-500 uppercase tracking-wider">
                    {sections.length} Sections · {totalLessons} Lessons ·{" "}
                    {formatDuration(course.totalDuration || 0)} Total Duration
                  </p>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={toggleAllSections}
                  className="self-start sm:self-auto text-xs font-mono uppercase tracking-wider border-neutral-300 hover:bg-neutral-100 cursor-pointer"
                >
                  {openSections.length === sections.length
                    ? "Collapse All"
                    : "Expand All Sections"}
                </Button>
              </div>

              {/* Accordion List */}
              <Accordion
                type="multiple"
                value={openSections}
                onValueChange={setOpenSections}
                className="space-y-3"
              >
                {sections.map((section, sIdx) => {
                  const sectionLessons = section.lessons || [];
                  const sectionDuration = sectionLessons.reduce(
                    (acc, curr) => acc + (curr.duration || 0),
                    0
                  );

                  return (
                    <AccordionItem
                      key={section._id || sIdx}
                      value={section._id}
                      className="border border-neutral-200 rounded-xl overflow-hidden data-[state=open]:border-neutral-900 transition-colors"
                    >
                      <AccordionTrigger className="px-6 py-4 bg-neutral-50 hover:bg-neutral-100/80 transition-colors hover:no-underline">
                        <div className="flex items-center gap-4 text-left w-full pr-4">
                          <span className="w-8 h-8 rounded-lg bg-neutral-950 text-white flex items-center justify-center text-xs font-mono font-bold shrink-0">
                            {String(sIdx + 1).padStart(2, "0")}
                          </span>
                          <div className="flex-1 min-w-0">
                            <h3 className="text-sm font-semibold text-neutral-950 truncate">
                              {section.title}
                            </h3>
                            <span className="text-xs font-mono text-neutral-500 uppercase tracking-wider">
                              {sectionLessons.length} Lessons ·{" "}
                              {formatDuration(sectionDuration)}
                            </span>
                          </div>
                        </div>
                      </AccordionTrigger>

                      <AccordionContent className="px-6 pt-2 pb-4 bg-white divide-y divide-neutral-100">
                        {sectionLessons.map((lesson, lIdx) => {
                          const isAccessible = lesson.isFree;
                          const isSelected =
                            previewVideoUrl && previewVideoUrl === lesson.videoUrl;

                          return (
                            <div
                              key={lesson._id || lIdx}
                              onClick={() => handleLessonClick(lesson)}
                              className={`flex items-center justify-between py-3 px-3 rounded-lg transition-all duration-200 ${
                                isAccessible
                                  ? isSelected
                                    ? "bg-neutral-950 text-white"
                                    : "hover:bg-neutral-50 cursor-pointer text-neutral-900"
                                  : "hover:bg-neutral-50 cursor-not-allowed opacity-60 text-neutral-500"
                              }`}
                            >
                              <div className="flex items-center gap-3 min-w-0 pr-4">
                                <div
                                  className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                                    isSelected
                                      ? "bg-white text-black"
                                      : isAccessible
                                      ? "bg-neutral-100 text-neutral-900"
                                      : "bg-neutral-100 text-neutral-400"
                                  }`}
                                >
                                  {isAccessible ? (
                                    <PlayCircle className="h-3.5 w-3.5" />
                                  ) : (
                                    <Lock className="h-3.5 w-3.5" />
                                  )}
                                </div>

                                <div className="min-w-0">
                                  <span
                                    className={`text-sm truncate block ${
                                      isSelected
                                        ? "font-semibold text-white"
                                        : "font-medium text-neutral-900"
                                    }`}
                                  >
                                    {lesson.title}
                                  </span>
                                </div>
                              </div>

                              <div className="flex items-center gap-3 shrink-0">
                                {lesson.isFree ? (
                                  <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider bg-neutral-900 text-white font-semibold">
                                    Free Preview
                                  </span>
                                ) : (
                                  <span className="text-[10px] font-mono uppercase text-neutral-400">
                                    Enrolled Only
                                  </span>
                                )}
                                <span
                                  className={`text-xs font-mono ${
                                    isSelected ? "text-neutral-300" : "text-neutral-500"
                                  }`}
                                >
                                  {formatDuration(lesson.duration || 0)}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </AccordionContent>
                    </AccordionItem>
                  );
                })}
              </Accordion>
            </section>

            {/* Prerequisites & Requirements Section */}
            <section
              id="requirements"
              className="scroll-mt-36 p-8 rounded-2xl bg-white border border-neutral-200 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-neutral-100">
                <div className="h-8 w-8 rounded-lg bg-neutral-900 text-white flex items-center justify-center font-mono text-xs">
                  <Shield className="h-4 w-4" />
                </div>
                <h2 className="text-xl font-bold tracking-tight text-neutral-950">
                  Prerequisites & Requirements
                </h2>
              </div>

              {course.requirements && course.requirements.length > 0 ? (
                <ul className="space-y-3">
                  {course.requirements.map((req, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-neutral-900 mt-2 shrink-0"></div>
                      <span className="text-sm text-neutral-700 leading-relaxed font-normal">
                        {req}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-neutral-600">
                  Basic computer literacy and a motivated mindset. No prior advanced domain experience required.
                </p>
              )}
            </section>

            {/* Instructor Profile Section */}
            {course.instructor && (
              <section
                id="instructor"
                className="scroll-mt-36 p-8 rounded-2xl bg-white border border-neutral-200 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-neutral-100">
                  <div className="h-8 w-8 rounded-lg bg-neutral-900 text-white flex items-center justify-center font-mono text-xs">
                    <Users className="h-4 w-4" />
                  </div>
                  <h2 className="text-xl font-bold tracking-tight text-neutral-950">
                    Lead Faculty
                  </h2>
                </div>

                <div className="flex flex-col sm:flex-row items-start gap-6">
                  <div className="w-20 h-20 rounded-2xl bg-neutral-950 text-white flex items-center justify-center text-2xl font-bold font-mono shrink-0 shadow-md">
                    {course.instructor.name
                      ? course.instructor.name.charAt(0)
                      : "F"}
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-bold text-neutral-950">
                        {course.instructor.name || "Senior Faculty"}
                      </h3>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-neutral-100 text-neutral-700">
                        Verified
                      </span>
                    </div>

                    <p className="text-xs font-mono uppercase tracking-wider text-neutral-500">
                      {course.instructor.title || "Senior Educator"}
                    </p>

                    <p className="text-sm text-neutral-600 leading-relaxed pt-2">
                      {course.instructor.bio ||
                        "Devoted to conceptual clarity, rigorous pedagogical structure, and empowering students to achieve academic excellence."}
                    </p>
                  </div>
                </div>
              </section>
            )}

            {/* Student Reviews Section */}
            <section
              id="reviews"
              className="scroll-mt-36 p-8 rounded-2xl bg-white border border-neutral-200 shadow-sm"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-neutral-100">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-neutral-900 text-white flex items-center justify-center font-mono text-xs">
                    <Star className="h-4 w-4" />
                  </div>
                  <h2 className="text-xl font-bold tracking-tight text-neutral-950">
                    Student Reviews & Feedback
                  </h2>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center">
                    {renderStars(course.rating)}
                  </div>
                  <span className="text-2xl font-bold text-neutral-950 font-mono">
                    {(course.rating || 5.0).toFixed(1)}
                  </span>
                  <span className="text-xs text-neutral-500 font-mono uppercase">
                    / 5.0 Rating
                  </span>
                </div>
              </div>

              {reviews.length > 0 ? (
                <div className="space-y-6 divide-y divide-neutral-100">
                  {reviews.map((rev) => (
                    <div key={rev.id || rev._id} className="pt-6 first:pt-0">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-neutral-900 text-white flex items-center justify-center text-xs font-mono font-bold">
                            {rev.user?.name ? rev.user.name.charAt(0) : "S"}
                          </div>
                          <div>
                            <h4 className="text-sm font-semibold text-neutral-900">
                              {rev.user?.name || "Verified Student"}
                            </h4>
                            <span className="text-[11px] text-neutral-500 font-mono">
                              {new Date(rev.date || rev.createdAt || Date.now()).toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              })}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center">
                          {renderStars(rev.rating || 5)}
                        </div>
                      </div>

                      <p className="text-sm text-neutral-700 leading-relaxed font-normal">
                        {rev.comment}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10 bg-neutral-50 rounded-xl border border-neutral-100">
                  <Star className="h-8 w-8 text-neutral-400 mx-auto mb-2" />
                  <p className="text-sm font-medium text-neutral-800">
                    Be the First to Review
                  </p>
                  <p className="text-xs text-neutral-500 mt-1">
                    Enroll today and share your academic feedback with the community.
                  </p>
                </div>
              )}
            </section>
          </div>

          {/* ===================================================================== */}
          {/* STICKY DESKTOP CHECKOUT & SPECIFICATION SIDEBAR (4 Cols) */}
          {/* ===================================================================== */}
          <div className="lg:col-span-4 space-y-6">
            <div className="sticky top-28 rounded-2xl bg-white border border-neutral-200 shadow-xl overflow-hidden">
              {/* Header Pricing Box */}
              <div className="p-6 bg-[#090B0C] text-white border-b border-white/10">
                <div className="flex items-baseline justify-between">
                  <div className="flex items-baseline gap-2">
                    {course.isFree || course.price === 0 ? (
                      <span className="text-3xl font-extrabold tracking-tight font-mono text-white">
                        FREE
                      </span>
                    ) : (
                      <>
                        <span className="text-3xl font-extrabold tracking-tight font-mono text-white">
                          {currencySymbol}
                          {(course.discountPrice ?? course.price)?.toLocaleString()}
                        </span>
                        {hasDiscount && (
                          <span className="text-sm font-mono text-neutral-400 line-through">
                            {currencySymbol}
                            {course.price?.toLocaleString()}
                          </span>
                        )}
                      </>
                    )}
                  </div>

                  {hasDiscount && (
                    <span className="px-2.5 py-1 rounded text-xs font-mono uppercase tracking-wider bg-white text-black font-bold">
                      Save {course.discountPercent}%
                    </span>
                  )}
                </div>

                <p className="mt-2 text-xs font-mono text-neutral-400 uppercase tracking-wider">
                  Guaranteed full lifetime access & updates
                </p>
              </div>

              {/* Action Buttons & Features */}
              <div className="p-6 space-y-6">
                <Button
                  onClick={handleEnroll}
                  size="lg"
                  className="w-full bg-neutral-950 hover:bg-neutral-800 text-white font-semibold py-4 rounded-xl shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0 text-sm font-mono uppercase tracking-wider cursor-pointer"
                >
                  {course.isFree ? "Start Learning Free" : "Enroll in Course"}
                </Button>

                {/* Guarantee Banner */}
                <div className="flex items-center gap-3 p-3 rounded-xl bg-neutral-50 border border-neutral-100 text-xs text-neutral-600">
                  <ShieldCheck className="h-5 w-5 text-neutral-900 shrink-0" />
                  <span>
                    <strong>30-Day Money-Back Guarantee.</strong> No questions asked.
                  </span>
                </div>

                {/* Course Includes Checklist */}
                <div className="space-y-3 pt-2 border-t border-neutral-100">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-500 font-semibold">
                    This Course Includes
                  </h4>

                  <ul className="space-y-2.5 text-xs text-neutral-700">
                    <li className="flex items-center gap-2.5">
                      <Clock className="h-4 w-4 text-neutral-900 shrink-0" />
                      <span>{formatDuration(course.totalDuration || 0)} On-Demand Video</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <FileText className="h-4 w-4 text-neutral-900 shrink-0" />
                      <span>{totalLessons} Practical Modules & Resources</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Download className="h-4 w-4 text-neutral-900 shrink-0" />
                      <span>Source Code & Downloadable Files</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Smartphone className="h-4 w-4 text-neutral-900 shrink-0" />
                      <span>Access on Mobile, Tablet & Desktop</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Zap className="h-4 w-4 text-neutral-900 shrink-0" />
                      <span>Direct Faculty Mentorship Channel</span>
                    </li>
                    {course.certificateEnabled && (
                      <li className="flex items-center gap-2.5">
                        <Award className="h-4 w-4 text-neutral-900 shrink-0" />
                        <span>Verifiable Digital Certificate</span>
                      </li>
                    )}
                  </ul>
                </div>

                {/* Quick Share Action */}
                <div className="pt-2 border-t border-neutral-100">
                  <Button
                    variant="outline"
                    onClick={handleShare}
                    className="w-full text-xs font-mono uppercase tracking-wider border-neutral-300 hover:bg-neutral-100 cursor-pointer"
                  >
                    <Share2 className="h-3.5 w-3.5 mr-2" />
                    Share with Classmates
                  </Button>
                </div>
              </div>
            </div>

            {/* Course Specifications Card */}
            <div className="p-6 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-4">
              <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-500 font-semibold pb-2 border-b border-neutral-100">
                Specifications
              </h4>

              <div className="space-y-3 text-xs font-mono">
                <div className="flex justify-between items-center text-neutral-600">
                  <span className="uppercase">Skill Level</span>
                  <span className="font-semibold text-neutral-950">
                    {course.level}
                  </span>
                </div>
                <div className="flex justify-between items-center text-neutral-600">
                  <span className="uppercase">Language</span>
                  <span className="font-semibold text-neutral-950">
                    {course.language}
                  </span>
                </div>
                <div className="flex justify-between items-center text-neutral-600">
                  <span className="uppercase">Lectures</span>
                  <span className="font-semibold text-neutral-950">{totalLessons}</span>
                </div>
                <div className="flex justify-between items-center text-neutral-600">
                  <span className="uppercase">Enrolled Learners</span>
                  <span className="font-semibold text-neutral-950">
                    {(course.enrolledCount || 0).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center text-neutral-600">
                  <span className="uppercase">Certificate</span>
                  <span className="font-semibold text-neutral-950">
                    {course.certificateEnabled ? "Yes" : "No"}
                  </span>
                </div>
              </div>
            </div>

            {/* Tags Cloud */}
            {course.tags && course.tags.length > 0 && (
              <div className="p-6 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-500 font-semibold">
                  Course Tags
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {course.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono uppercase bg-neutral-100 text-neutral-800 border border-neutral-200 hover:bg-neutral-200 transition-colors"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MOBILE STICKY BOTTOM ACTION DOCK */}
      {/* ========================================================================= */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#090B0C]/95 backdrop-blur-xl border-t border-white/10 px-4 py-3">
        <div className="flex items-center justify-between gap-4 max-w-md mx-auto">
          <div>
            <div className="text-[11px] font-mono uppercase text-neutral-400">Total Tuition</div>
            <div className="text-xl font-bold font-mono text-white">
              {course.isFree || course.price === 0 ? (
                "FREE"
              ) : (
                <>
                  {currencySymbol}
                  {(course.discountPrice ?? course.price)?.toLocaleString()}
                </>
              )}
            </div>
          </div>

          <Button
            onClick={handleEnroll}
            className="flex-1 bg-white text-black hover:bg-neutral-200 font-semibold font-mono text-xs uppercase tracking-wider py-3 rounded-xl cursor-pointer"
          >
            {course.isFree ? "Start Learning Free" : "Enroll in Course"}
          </Button>
        </div>
      </div>

      <Footer />
    </div>
  );
}
