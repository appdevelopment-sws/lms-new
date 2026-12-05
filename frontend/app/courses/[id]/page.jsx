"use client";

import React, { useEffect, useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import Link from "next/link";
import {
  motion,
  useScroll,
  useSpring,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import {
  Star,
  Clock,
  BookOpen,
  Award,
  Users,
  ChevronRight,
  ArrowRight,
  Share2,
  Check,
  CheckCircle2,
  PlayCircle,
  FileText,
  ShieldCheck,
  Sparkles,
  Lock,
  Layers,
  Globe,
  Smartphone,
  Zap,
  X,
  Briefcase,
  Rocket,
  GraduationCap,
} from "lucide-react";
import { toast } from "sonner";
import TopBar from "../../sections/TopBar";
import Nav from "../../sections/Nav";
import Footer from "../../sections/Footer";
import CallbackSection from "../../sections/landing/CallbackSection";
import { ContactServices } from "@/services/contact.service";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { VideoPlayer } from "@/components/videoPlayer";
import { courseService } from "@/services/course.service";
import { getMediaUrl } from "@/app/utils/getAssetsUrl";
import { usePlatformSettings } from "@/hooks/usePlatformSettings";
import { brandName } from "@/app/contants";
import { staticCoursesList } from "../staticCoursesData";

const SECTION_LINKS = [
  { id: "overview", label: "Overview" },
  { id: "curriculum", label: "Syllabus" },
  { id: "requirements", label: "Prerequisites" },
  { id: "instructor", label: "Mentor" },
  { id: "reviews", label: "Reviews" },
];

function resolveMediaSrc(path, fallback = "/images/smartLearning.png") {
  if (!path || typeof path !== "string") return fallback;
  if (path.startsWith("/images/")) return path;
  return getMediaUrl(path) || fallback;
}

function formatDuration(minutes = 0) {
  const total = Math.max(0, Number(minutes) || 0);
  const h = Math.floor(total / 60);
  const m = total % 60;
  if (h && m) return `${h}h ${m}m`;
  if (h) return `${h}h`;
  return `${m}m`;
}

function RatingStars({ rating = 0, tone = "dark" }) {
  const filled = Math.floor(Number(rating) || 0);
  return (
    <div className="inline-flex items-center gap-0.5" aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < filled
              ? tone === "hero"
                ? "text-[#FFE066] fill-[#FFE066]"
                : "text-[#F59E0B] fill-[#F59E0B]"
              : tone === "hero"
              ? "text-white/25"
              : "text-slate-200 fill-slate-200"
          }`}
        />
      ))}
    </div>
  );
}

function HeroMediaCard({
  course,
  currentVideoUrl,
  activePreviewTitle,
  videoPlayerRef,
  onBookDemo,
  prefersReducedMotion,
}) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRX = useSpring(rotateX, { stiffness: 180, damping: 20 });
  const springRY = useSpring(rotateY, { stiffness: 180, damping: 20 });

  const handleMove = (e) => {
    if (currentVideoUrl || prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(-py * 8);
    rotateY.set(px * 8);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div style={{ perspective: 1000 }} ref={videoPlayerRef}>
      <motion.div
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX: springRX,
                rotateY: springRY,
                transformStyle: "preserve-3d",
              }
        }
        className="rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 p-3 shadow-[0_32px_70px_-15px_rgba(2,25,130,0.55)]"
      >
        <div className="relative aspect-video rounded-2xl overflow-clip bg-[#0D133D]">
          {currentVideoUrl ? (
            <VideoPlayer
              url={currentVideoUrl}
              title={activePreviewTitle || course.title}
            />
          ) : (
            <>
              <img
                src={resolveMediaSrc(course.thumbnail)}
                alt={course.title}
                className="block w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D133D]/85 via-[#0D133D]/20 to-transparent" />
              <button
                type="button"
                onClick={onBookDemo}
                className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE066]"
              >
                <span className="w-16 h-16 rounded-full bg-[#FFB800] text-[#0D133D] flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                  <PlayCircle className="w-8 h-8" />
                </span>
                <span className="px-4 py-1.5 rounded-full bg-white text-[#0D133D] text-xs font-extrabold shadow-lg">
                  Watch / Book Free Live Demo
                </span>
              </button>
            </>
          )}
        </div>

        <div className="mt-3 flex items-center justify-between px-2 text-xs text-blue-100">
          <span className="inline-flex items-center gap-2 font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Admissions Open · Live + Recorded</span>
          </span>
          <span className="font-bold text-[#FFE066]">
            {course.certificateEnabled ? "Verified Certificate" : "Mentor-Led"}
          </span>
        </div>
      </motion.div>
    </div>
  );
}

export default function CourseDetailPage() {
  const params = useParams();
  const id = params?.id;
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();

  const { isAuthenticated } = useSelector((state) => state.auth);
  const { settings } = useSelector((state) => state.appSettings || {});
  const platformSettings = usePlatformSettings();
  const displayBrand = platformSettings.platformName || brandName;

  const [course, setCourse] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [myRating, setMyRating] = useState(5);
  const [myComment, setMyComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [openSections, setOpenSections] = useState([]);
  const [previewVideoUrl, setPreviewVideoUrl] = useState("");
  const [activePreviewTitle, setActivePreviewTitle] = useState("");
  const [activeSection, setActiveSection] = useState("overview");

  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [demoSubmitting, setDemoSubmitting] = useState(false);
  const [demoSubmitted, setDemoSubmitted] = useState(false);
  const [demoForm, setDemoForm] = useState({
    name: "",
    mobile: "",
    email: "",
    course: "",
    remarks: "",
  });

  const dialogRef = useRef(null);
  const videoPlayerRef = useRef(null);
  const currencySymbol = settings?.currency?.symbol || "₹";

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  // Sync native <dialog> modal open/close
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (demoModalOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [demoModalOpen]);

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
            const totalResources =
              backendDoc.sections?.reduce(
                (acc, s) => acc + (s.resources?.length || 0),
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
                : "Career Program");

            setCourse({
              id: backendDoc._id,
              _id: backendDoc._id,
              slug: backendDoc.slug || backendDoc._id,
              title: backendDoc.title,
              category: categoryName,
              level: backendDoc.level || "All Levels",
              language: backendDoc.language || "English",
              totalDuration: durationMinutes,
              totalLectures,
              totalResources,
              rating:
                typeof backendDoc.rating === "object"
                  ? Number(backendDoc.rating?.average ?? 0)
                  : Number(backendDoc.rating ?? 0),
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
                "Comprehensive structured learning program designed by experienced faculty and industry practitioners.",
              sections: backendDoc.sections || [],
              whatYouWillLearn: backendDoc.whatYouWillLearn || [],
              requirements:
                backendDoc.requirements?.length > 0
                  ? backendDoc.requirements
                  : [
                      "Basic computer literacy and curiosity to build practical skills",
                      "Consistent dedication to live sessions, labs, and assessments",
                    ],
              instructor: backendDoc.instructor || {
                name: `${displayBrand} Faculty`,
                title: "Senior Academic & Industry Mentor",
                bio: "Devoted to conceptual clarity, hands-on project guidance, and helping learners achieve measurable career outcomes.",
              },
              certificateEnabled: Boolean(
                backendDoc.certificateEnabled !== false
              ),
              tags: backendDoc.tags || [],
              isBackend: true,
            });

            if (backendDoc.sections?.length > 0) {
              setOpenSections([backendDoc.sections[0]._id || "sec_0"]);
            }

            try {
              const revRes = await courseService.getCourseReviews(backendDoc._id);
              if (revRes?.reviews) setReviews(revRes.reviews);
            } catch {
              setReviews([]);
            }
          } else if (staticMatch) {
            const mappedSections = (staticMatch.curriculum || []).map(
              (item, idx) => ({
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
              })
            );

            setCourse({
              id: staticMatch.id,
              _id: staticMatch.id,
              slug: staticMatch.slug || staticMatch.id,
              title: staticMatch.title,
              category: staticMatch.category || "Foundation",
              level: staticMatch.target || "All Levels",
              language: "English",
              totalDuration: 1200,
              totalLectures: mappedSections.length * 2,
              totalResources: 0,
              rating: staticMatch.rating || 4.9,
              reviewsCount: staticMatch.reviewsCount || 85,
              enrolledCount: 120,
              isFree: staticMatch.isFree || false,
              price: staticMatch.rawPrice || 0,
              discountPrice: staticMatch.discountPrice,
              discountPercent: staticMatch.discountPercent || 0,
              thumbnail: staticMatch.img,
              description: staticMatch.description,
              sections: mappedSections,
              whatYouWillLearn:
                staticMatch.whatYouWillLearn || staticMatch.curriculum || [],
              requirements: staticMatch.requirements || [
                "Basic understanding of foundational concepts",
                "Dedication to regular practice and assignments",
              ],
              instructor: {
                name: staticMatch.instructor || `${displayBrand} Faculty`,
                title: "Distinguished Academic Mentor",
                bio: "Devoted to conceptual clarity and student success.",
              },
              certificateEnabled: true,
              tags: staticMatch.subjects || ["Foundation", "Mentorship"],
              isBackend: false,
            });
            if (mappedSections.length > 0) {
              setOpenSections([mappedSections[0]._id]);
            }
          } else {
            setCourse(null);
          }
        }
      } catch {
        if (isMounted) setCourse(null);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    loadCourse();
    return () => {
      isMounted = false;
    };
  }, [id, displayBrand]);

  useEffect(() => {
    if (isLoading || !course || typeof IntersectionObserver === "undefined") {
      return;
    }
    const observed = SECTION_LINKS.map((s) =>
      document.getElementById(s.id)
    ).filter(Boolean);
    if (observed.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-140px 0px -55% 0px", threshold: 0.05 }
    );

    observed.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isLoading, course]);

  const openDemoModal = () => {
    setDemoSubmitted(false);
    setDemoForm((prev) => ({
      ...prev,
      course: course?.title || "",
      remarks: `I want to book a free demo for ${course?.title || "this course"}.`,
    }));
    setDemoModalOpen(true);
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
      if (!lesson.videoUrl) {
        toast.info("Preview video for this lesson will be available soon.");
        return;
      }
      setPreviewVideoUrl(lesson.videoUrl);
      setActivePreviewTitle(lesson.title);

      if (videoPlayerRef.current) {
        videoPlayerRef.current.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "center",
        });
      }
    } else {
      toast.info(
        "This lesson is reserved for enrolled learners. Enroll to unlock full access."
      );
    }
  };

  const allSectionIds = (course?.sections || []).map(
    (s, idx) => s._id || `sec_${idx}`
  );
  const allSectionsExpanded =
    allSectionIds.length > 0 && openSections.length === allSectionIds.length;

  const toggleAllSections = () => {
    if (allSectionIds.length === 0) return;
    setOpenSections(allSectionsExpanded ? [] : allSectionIds);
  };

  const demoDialogElement = (
    <dialog
      ref={dialogRef}
      aria-label="Book a Free Demo"
      onClose={() => setDemoModalOpen(false)}
      onClick={(e) => {
        if (e.target === dialogRef.current) setDemoModalOpen(false);
      }}
      className="m-auto w-full max-w-5xl max-h-[90dvh] rounded-[28px] bg-transparent p-0 backdrop:bg-[#0D133D]/65 backdrop:backdrop-blur-sm overscroll-contain open:block"
    >
      <div className="relative w-full rounded-[28px] overflow-y-auto max-h-[90dvh] shadow-2xl">
        <button
          type="button"
          onClick={() => setDemoModalOpen(false)}
          aria-label="Close demo modal"
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-[#0D133D] flex items-center justify-center shadow-md transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
        <CallbackSection
          isModal
          displayBrand={displayBrand}
          formData={demoForm}
          submitting={demoSubmitting}
          submitted={demoSubmitted}
          onInputChange={(e) =>
            setDemoForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
          }
          onSubmit={async (e) => {
            e.preventDefault();
            if (!demoForm.name.trim() || !demoForm.mobile.trim()) {
              toast.error("Please enter your name and mobile number.");
              return;
            }
            setDemoSubmitting(true);
            try {
              const res = await ContactServices.createContact({
                name: demoForm.name.trim(),
                mobile: demoForm.mobile.trim(),
                email: demoForm.email.trim(),
                subject: `Demo Request: ${demoForm.course}`,
                course: demoForm.course,
                message: demoForm.remarks,
                type: "callback",
                source: "course_demo_modal",
              });
              if (res?.success) {
                setDemoSubmitted(true);
                toast.success("Demo request submitted! Our advisor will contact you soon.");
              } else {
                toast.error("Could not submit demo request. Please try again.");
              }
            } catch {
              toast.error("Could not submit demo request. Please try again.");
            } finally {
              setDemoSubmitting(false);
            }
          }}
        />
      </div>
    </dialog>
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white text-[#0D133D] flex flex-col">
        <TopBar />
        <Nav sticky />
        <main className="flex-1">
          <div className="bg-gradient-to-br from-[#021982] via-[#0428AE] to-[#0745F2] py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 animate-pulse">
              <div className="lg:col-span-7 space-y-5">
                <div className="h-6 w-48 rounded-full bg-white/15" />
                <div className="h-12 w-4/5 rounded-2xl bg-white/20" />
                <div className="h-20 w-full max-w-xl rounded-2xl bg-white/10" />
              </div>
              <div className="lg:col-span-5">
                <div className="aspect-video rounded-3xl bg-white/15 border border-white/20" />
              </div>
            </div>
          </div>
        </main>
        {demoDialogElement}
        <Footer />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] text-[#0D133D] flex flex-col">
        <TopBar />
        <Nav sticky />
        <main className="flex-1 flex items-center justify-center px-4 py-20">
          <div className="max-w-md w-full rounded-3xl bg-white border border-slate-200 shadow-xl p-8 text-center">
            <div className="w-14 h-14 rounded-2xl bg-[#0745F2]/10 text-[#0745F2] flex items-center justify-center mx-auto mb-4">
              <BookOpen className="h-7 w-7" />
            </div>
            <h1 className="text-2xl font-extrabold text-[#0D133D] mb-2">
              Course Not Found
            </h1>
            <p className="text-sm text-slate-600 mb-7">
              The course you are looking for does not exist or may have been unlisted.
            </p>
            <Link
              href="/courses"
              className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-xl bg-[#0745F2] hover:bg-[#0535C4] text-white text-sm font-bold shadow-lg transition-all"
            >
              <span>Browse All Courses</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </main>
        {demoDialogElement}
        <Footer />
      </div>
    );
  }

  const sections = course.sections || [];
  const totalLessons =
    course.totalLectures ||
    sections.reduce((sum, s) => sum + (s.lessons?.length || 0), 0);

  const hasDiscount =
    Boolean(course.discountPrice) &&
    Boolean(course.price) &&
    course.discountPrice < course.price;

  const firstPlayableFree = sections
    .flatMap((s) => s.lessons || [])
    .find((l) => l.isFree && l.videoUrl);

  const currentVideoUrl =
    previewVideoUrl || course.introVideo || firstPlayableFree?.videoUrl || "";

  const displayPriceValue = course.discountPrice ?? course.price;

  return (
    <div className="min-h-screen bg-white text-[#0D133D] font-sans antialiased overflow-x-clip selection:bg-[#0745F2] selection:text-white pb-24 lg:pb-0">
      {/* Global Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0745F2] via-[#38BDF8] to-[#FFB800] origin-left z-[60]"
      />

      <TopBar />
      <Nav sticky />

      <main>
        {/* ================================================================= */}
        {/* 1. FLAGSHIP ROYAL BLUE HERO                                       */}
        {/* ================================================================= */}
        <section className="relative bg-gradient-to-br from-[#021982] via-[#0428AE] to-[#0745F2] text-white pt-10 pb-20 sm:pt-14 sm:pb-24 overflow-clip">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:48px_48px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -left-24 w-[420px] h-[420px] rounded-full bg-[#38BDF8]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 right-6 w-[380px] h-[380px] rounded-full bg-[#FFB800]/15 blur-3xl"
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4 mb-8 text-xs font-semibold text-blue-100/85">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-1.5 min-w-0 overflow-hidden whitespace-nowrap"
              >
                <Link href="/" className="hover:text-[#FFE066] transition-colors shrink-0">
                  Home
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-blue-300/60 shrink-0" />
                <Link href="/courses" className="hover:text-[#FFE066] transition-colors shrink-0">
                  Courses
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-blue-300/60 shrink-0" />
                <span className="text-white truncate">{course.title}</span>
              </nav>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold backdrop-blur-md transition-colors cursor-pointer shrink-0"
              >
                <Share2 className="h-3.5 w-3.5 text-[#FFE066]" />
                <span>Share</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                className="lg:col-span-7 space-y-6"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-white text-[#0D133D] shadow-sm">
                    <Sparkles className="h-3.5 w-3.5 text-[#0745F2]" />
                    <span>{course.category}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/12 border border-white/20 text-blue-100 capitalize">
                    <Layers className="h-3.5 w-3.5 text-[#FFE066]" />
                    <span>{course.level}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/12 border border-white/20 text-blue-100 capitalize">
                    <Globe className="h-3.5 w-3.5 text-blue-200" />
                    <span>{course.language}</span>
                  </span>
                  {course.isFree ? (
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500 text-white">
                      100% Free Access
                    </span>
                  ) : hasDiscount ? (
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#FFB800] text-[#0D133D]">
                      Save {course.discountPercent}%
                    </span>
                  ) : null}
                </div>

                <div>
                  <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.08] text-balance">
                    {course.title}
                  </h1>
                  <p className="mt-4 text-sm sm:text-lg text-blue-100/90 leading-relaxed max-w-2xl line-clamp-3">
                    {course.description}
                  </p>
                  {course.description && course.description.length > 180 && (
                    <a
                      href="#overview"
                      className="inline-block mt-1.5 text-xs font-bold text-[#FFE066] hover:underline"
                    >
                      Read full description &darr;
                    </a>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="button"
                    onClick={handleEnroll}
                    className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#FFB800] hover:bg-[#ffc633] text-[#0D133D] font-extrabold text-sm shadow-xl hover:-translate-y-0.5 transition-all cursor-pointer"
                  >
                    <span>
                      {course.isFree ? "Start Learning Free" : "Enroll in Course"}
                    </span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </button>

                  <button
                    type="button"
                    onClick={openDemoModal}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white font-bold text-sm backdrop-blur-md transition-all cursor-pointer"
                  >
                    <PlayCircle className="w-4 h-4 text-[#FFE066]" />
                    <span>Book a Free Demo</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 px-3.5 py-3">
                    <RatingStars rating={course.rating} tone="hero" />
                    <p className="mt-1 text-xs font-semibold text-white">
                      <span className="font-extrabold text-sm">
                        {Number(course.rating || 0) > 0
                          ? Number(course.rating).toFixed(1)
                          : "0.0"}
                      </span>{" "}
                      <span className="text-blue-200/80 font-normal">
                        ({course.reviewsCount || 0})
                      </span>
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 px-3.5 py-3">
                    <div className="flex items-center gap-1.5 text-[#FFE066] text-xs font-bold">
                      <Users className="h-3.5 w-3.5" />
                      <span>Learners</span>
                    </div>
                    <p className="mt-1 text-sm font-extrabold text-white">
                      {course.enrolledCount || 0} Enrolled
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 px-3.5 py-3">
                    <div className="flex items-center gap-1.5 text-[#FFE066] text-xs font-bold">
                      <Clock className="h-3.5 w-3.5" />
                      <span>Duration</span>
                    </div>
                    <p className="mt-1 text-sm font-extrabold text-white">
                      {formatDuration(course.totalDuration) || "Self-Paced"}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 px-3.5 py-3">
                    <div className="flex items-center gap-1.5 text-[#FFE066] text-xs font-bold">
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>Syllabus</span>
                    </div>
                    <p className="mt-1 text-sm font-extrabold text-white">
                      {totalLessons} Lessons
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.08 }}
                className="lg:col-span-5"
              >
                <HeroMediaCard
                  course={course}
                  currentVideoUrl={currentVideoUrl}
                  activePreviewTitle={activePreviewTitle}
                  videoPlayerRef={videoPlayerRef}
                  onBookDemo={openDemoModal}
                  prefersReducedMotion={prefersReducedMotion}
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 2. FLOATING TRUST HIGHLIGHTS                                      */}
        {/* ================================================================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
          <div className="rounded-2xl bg-white border border-slate-200/90 shadow-[0_20px_50px_-15px_rgba(13,19,61,0.12)] p-4 sm:p-5 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Zap, title: "Live Mentor Sessions", sub: "Interactive doubt solving" },
              { icon: Briefcase, title: "Real Capstones", sub: "Portfolio-ready projects" },
              { icon: Award, title: "Verified Certificate", sub: "Industry recognized" },
              { icon: Rocket, title: "Placement Support", sub: "Mock interviews & referrals" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-center gap-3 p-2">
                  <div className="w-11 h-11 rounded-xl bg-[#0745F2]/8 text-[#0745F2] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm font-extrabold text-[#0D133D]">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-slate-500">{item.sub}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ================================================================= */}
        {/* 3. STICKY EDITORIAL SUB-NAV                                       */}
        {/* ================================================================= */}
        <div className="sticky top-[64px] z-30 mt-8 bg-white/95 backdrop-blur-md border-y border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 py-2.5 overflow-x-auto">
            <nav className="flex items-center gap-1.5">
              {SECTION_LINKS.map((s) => {
                const isActive = activeSection === s.id;
                return (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className={`relative px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
                      isActive
                        ? "text-white"
                        : "text-slate-600 hover:text-[#0745F2]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="courseSectionPill"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-[#0745F2]"
                      />
                    )}
                    <span className="relative z-10">{s.label}</span>
                  </a>
                );
              })}
            </nav>

            <div className="hidden md:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={openDemoModal}
                className="px-4 py-1.5 rounded-full border border-slate-300 text-[#0D133D] hover:border-[#0745F2] hover:text-[#0745F2] text-xs font-bold transition cursor-pointer"
              >
                Book Free Demo
              </button>
              <button
                type="button"
                onClick={handleEnroll}
                className="px-4 py-1.5 rounded-full bg-[#FFB800] hover:bg-[#f5b000] text-[#0D133D] text-xs font-extrabold transition cursor-pointer"
              >
                Enroll Now
              </button>
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* 4. EDITORIAL CONTENT + STICKY ENROLLMENT RAIL                     */}
        {/* ================================================================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-8 space-y-14">
            {/* Overview */}
            <div id="overview" className="scroll-mt-36 space-y-6">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#0745F2]">
                  Course Outcomes
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-[#0D133D] tracking-tight mt-1">
                  What You&apos;ll Master
                </h2>
                {course.description && (
                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed whitespace-pre-line">
                    {course.description}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(course.whatYouWillLearn?.length > 0
                  ? course.whatYouWillLearn
                  : [
                      "Build production-grade projects from scratch",
                      "Master core frameworks and industry workflows",
                      "Solve real-world case studies with mentor feedback",
                      "Prepare for technical interviews with mock reviews",
                    ]
                ).map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3.5 p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 hover:border-[#0745F2]/35 transition-colors"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#0745F2] shrink-0 mt-0.5" />
                    <span className="text-sm font-semibold text-[#0D133D] leading-relaxed">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              {course.tags?.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {course.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3.5 py-1 rounded-full bg-[#0745F2]/6 border border-[#0745F2]/15 text-xs font-bold text-[#0745F2]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <hr className="border-slate-200/80" />

            {/* Curriculum */}
            <div id="curriculum" className="scroll-mt-36 space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#0745F2]">
                    Detailed Syllabus
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-[#0D133D] tracking-tight mt-1">
                    Program Curriculum
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    {sections.length} Modules · {totalLessons} Lessons ·{" "}
                    {formatDuration(course.totalDuration) || "Structured"}
                  </p>
                </div>

                {sections.length > 0 && (
                  <button
                    type="button"
                    onClick={toggleAllSections}
                    className="px-4 py-2 rounded-full bg-slate-100 hover:bg-[#0745F2] text-[#0D133D] hover:text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    {allSectionsExpanded ? "Collapse All" : "Expand All"}
                  </button>
                )}
              </div>

              <Accordion
                type="multiple"
                value={openSections}
                onValueChange={setOpenSections}
                className="space-y-3"
              >
                {sections.map((section, sIdx) => {
                  const secId = section._id || `sec_${sIdx}`;
                  const lessons = section.lessons || [];
                  return (
                    <AccordionItem
                      key={secId}
                      value={secId}
                      className="rounded-2xl border border-slate-200 bg-[#F8FAFC] px-5 overflow-hidden"
                    >
                      <AccordionTrigger className="hover:no-underline py-4">
                        <div className="flex items-center gap-3.5 text-left">
                          <span className="w-8 h-8 rounded-xl bg-[#0745F2] text-white text-xs font-black flex items-center justify-center shrink-0">
                            {String(sIdx + 1).padStart(2, "0")}
                          </span>
                          <div>
                            <div className="text-sm sm:text-base font-extrabold text-[#0D133D]">
                              {section.title}
                            </div>
                            <div className="text-xs text-slate-500 font-medium">
                              {lessons.length} Lessons
                            </div>
                          </div>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-4 space-y-2">
                        {lessons.map((lesson, lIdx) => {
                          const hasVideo = Boolean(lesson.videoUrl?.trim());
                          return (
                            <button
                              key={lesson._id || lIdx}
                              type="button"
                              onClick={() => handleLessonClick(lesson)}
                              className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 rounded-xl bg-white border border-slate-200/80 hover:border-[#0745F2]/40 transition text-left cursor-pointer"
                            >
                              <div className="flex items-start sm:items-center gap-3 min-w-0">
                                {!hasVideo ? (
                                  <FileText className="w-4 h-4 text-amber-600 shrink-0 mt-0.5 sm:mt-0" />
                                ) : lesson.isFree ? (
                                  <PlayCircle className="w-4 h-4 text-[#0745F2] shrink-0 mt-0.5 sm:mt-0" />
                                ) : (
                                  <Lock className="w-4 h-4 text-slate-400 shrink-0 mt-0.5 sm:mt-0" />
                                )}
                                <div className="min-w-0">
                                  <div className="flex items-center gap-2 flex-wrap">
                                    {lesson.day && (
                                      <span className="px-2 py-0.5 rounded-md bg-blue-50 text-[#0745F2] border border-blue-200/70 text-[11px] font-bold shrink-0">
                                        {lesson.day}
                                      </span>
                                    )}
                                    <span className="text-xs sm:text-sm font-semibold text-[#0D133D]">
                                      {lesson.title}
                                    </span>
                                  </div>
                                  {lesson.description && (
                                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                                      {lesson.description}
                                    </p>
                                  )}
                                </div>
                              </div>
                              <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                                {!hasVideo && (
                                  <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200/70 text-[10px] font-bold">
                                    Syllabus
                                  </span>
                                )}
                                {hasVideo && lesson.isFree && (
                                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold">
                                    Free Preview
                                  </span>
                                )}
                                {lesson.duration > 0 && (
                                  <span className="text-xs text-slate-500">
                                    {formatDuration(lesson.duration)}
                                  </span>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </AccordionContent>
                    </AccordionItem>
                  );
                })}
              </Accordion>
            </div>

            <hr className="border-slate-200/80" />

            {/* Prerequisites */}
            <div id="requirements" className="scroll-mt-36 space-y-4">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#0745F2]">
                  Before You Start
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-[#0D133D] tracking-tight mt-1">
                  Prerequisites &amp; Eligibility
                </h2>
              </div>
              <ul className="space-y-3 pt-1">
                {course.requirements.map((req, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm text-slate-700 font-medium"
                  >
                    <Check className="w-4 h-4 text-[#0745F2] shrink-0 mt-1" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Lead Mentor Spotlight */}
            <div
              id="instructor"
              className="scroll-mt-36 rounded-3xl bg-gradient-to-br from-[#021982] via-[#0428AE] to-[#0745F2] text-white p-7 sm:p-9 shadow-xl"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                <div className="w-16 h-16 rounded-2xl bg-[#FFB800] text-[#0D133D] flex items-center justify-center shrink-0">
                  <GraduationCap className="w-8 h-8" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#FFE066]">
                    Lead Faculty &amp; Mentor
                  </div>
                  <h2 className="text-2xl font-black mt-0.5">
                    {course.instructor?.name || `${displayBrand} Faculty`}
                  </h2>
                  <p className="text-xs sm:text-sm text-blue-200 font-semibold">
                    {course.instructor?.title}
                  </p>
                  <p className="text-sm text-blue-100/90 mt-3 leading-relaxed">
                    {course.instructor?.bio}
                  </p>
                </div>
              </div>
            </div>

            {/* Student Reviews */}
            <div id="reviews" className="scroll-mt-36 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#0745F2]">
                    Verified Outcomes
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-[#0D133D] tracking-tight mt-1">
                    Student Reviews
                  </h2>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#F8FAFC] border border-slate-200">
                  <RatingStars
                    rating={
                      reviews.length > 0
                        ? reviews.reduce((s, r) => s + Number(r.rating || 0), 0) /
                          reviews.length
                        : Number(course.rating || 0)
                    }
                  />
                  <span className="text-sm font-black text-[#0D133D]">
                    {reviews.length > 0
                      ? `${(
                          reviews.reduce((s, r) => s + Number(r.rating || 0), 0) /
                          reviews.length
                        ).toFixed(1)} / 5.0`
                      : Number(course.rating || 0) > 0
                      ? `${Number(course.rating).toFixed(1)} / 5.0`
                      : "No ratings yet"}
                  </span>
                </div>
              </div>

              {reviews.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {reviews.map((rev, idx) => (
                    <div
                      key={rev._id || idx}
                      className="p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 space-y-2.5"
                    >
                      <RatingStars rating={rev.rating || 5} />
                      {rev.comment || rev.review ? (
                        <p className="text-sm text-slate-700 leading-relaxed">
                          &ldquo;{rev.comment || rev.review}&rdquo;
                        </p>
                      ) : null}
                      <div className="text-xs font-extrabold text-[#0D133D]">
                        {rev.user?.name || "Verified Learner"}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 text-sm text-slate-600">
                  No student reviews yet. Enrolled learners can share their feedback below.
                </div>
              )}

              {isAuthenticated && course.isBackend && (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    try {
                      setSubmittingReview(true);
                      await courseService.addOrUpdateReview(course._id, {
                        rating: myRating,
                        comment: myComment.trim(),
                      });
                      toast.success("Your review has been saved!");
                      setMyComment("");
                      const revRes = await courseService.getCourseReviews(course._id);
                      if (revRes?.reviews) setReviews(revRes.reviews);
                    } catch (err) {
                      toast.error(
                        err?.response?.data?.message ||
                          "Only enrolled learners can submit a review."
                      );
                    } finally {
                      setSubmittingReview(false);
                    }
                  }}
                  className="p-5 rounded-2xl bg-white border border-slate-200 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#0D133D]">
                      Leave a Review
                    </span>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setMyRating(star)}
                          className="p-1 cursor-pointer"
                        >
                          <Star
                            className={`w-4 h-4 ${
                              star <= myRating
                                ? "fill-amber-400 text-amber-400"
                                : "text-slate-300"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    value={myComment}
                    onChange={(e) => setMyComment(e.target.value)}
                    placeholder="Share your experience with this course..."
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0745F2]"
                  />
                  <button
                    type="submit"
                    disabled={submittingReview}
                    className="px-4 py-2 rounded-xl bg-[#0745F2] hover:bg-[#0535C4] text-white text-xs font-bold disabled:opacity-60 cursor-pointer"
                  >
                    {submittingReview ? "Submitting..." : "Submit Review"}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Sticky Conversion Card */}
          <aside className="lg:col-span-4 lg:sticky lg:top-32">
            <div className="rounded-3xl bg-white border border-slate-200 shadow-[0_24px_60px_-15px_rgba(13,19,61,0.14)] p-6 sm:p-7 space-y-5">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#0745F2] mb-1">
                  Program Tuition
                </div>
                <div className="flex items-baseline gap-3 flex-wrap">
                  <span className="text-3xl sm:text-4xl font-black text-[#0D133D]">
                    {course.isFree
                      ? "Free"
                      : `${currencySymbol}${Number(displayPriceValue || 0).toLocaleString("en-IN")}`}
                  </span>
                  {hasDiscount && (
                    <span className="text-sm text-slate-400 line-through font-semibold">
                      {currencySymbol}
                      {Number(course.price).toLocaleString("en-IN")}
                    </span>
                  )}
                  {hasDiscount && (
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-extrabold">
                      {course.discountPercent}% OFF
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={handleEnroll}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#0745F2] hover:bg-[#0535C4] text-white text-sm font-extrabold shadow-lg shadow-[#0745F2]/25 hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  <span>
                    {course.isFree ? "Start Learning Free" : "Enroll in Course"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={openDemoModal}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:bg-slate-100 text-[#0D133D] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                >
                  <PlayCircle className="w-4 h-4 text-[#0745F2]" />
                  <span>Book a Free Demo</span>
                </button>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#F4F7FF] border border-blue-100 text-xs text-slate-700">
                <ShieldCheck className="h-5 w-5 text-[#0745F2] shrink-0" />
                <span>
                  <strong className="text-[#0D133D]">
                    30-Day Money-Back Guarantee.
                  </strong>{" "}
                  Risk-free enrollment.
                </span>
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-100">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  This Program Includes
                </h3>
                <ul className="space-y-2.5 text-xs sm:text-[13px] text-slate-700 font-medium">
                  <li className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-[#0745F2]" />
                    <span>{formatDuration(course.totalDuration) || "Live + Recorded"} Content</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <BookOpen className="w-4 h-4 text-[#0745F2]" />
                    <span>{totalLessons} Structured Lessons</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <FileText className="w-4 h-4 text-[#0745F2]" />
                    <span>{course.totalResources || 10}+ Downloadable Resources</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Smartphone className="w-4 h-4 text-[#0745F2]" />
                    <span>Mobile &amp; Desktop Access</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Award className="w-4 h-4 text-[#0745F2]" />
                    <span>Verified Completion Certificate</span>
                  </li>
                </ul>
              </div>
            </div>
          </aside>
        </section>

        {/* ================================================================= */}
        {/* 5. BOTTOM CONVERSION BANNER                                       */}
        {/* ================================================================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="rounded-[28px] bg-gradient-to-r from-[#021982] via-[#0745F2] to-[#1D35EC] text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-black">
                Ready to Master {course.title}?
              </h2>
              <p className="text-sm text-blue-100">
                Experience a free live demo session or enroll today to secure your seat in the upcoming batch.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={openDemoModal}
                className="px-6 py-3 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white text-sm font-bold transition cursor-pointer"
              >
                Book Free Demo
              </button>
              <button
                type="button"
                onClick={handleEnroll}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#FFB800] hover:bg-[#ffc633] text-[#0D133D] text-sm font-extrabold shadow-lg transition cursor-pointer"
              >
                <span>Enroll Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Sticky Action Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-3 flex items-center gap-3 shadow-lg">
        <button
          type="button"
          onClick={openDemoModal}
          className="flex-1 py-2.5 px-4 rounded-full border border-[#0745F2] text-[#0745F2] font-bold text-xs cursor-pointer"
        >
          Book Demo
        </button>
        <button
          type="button"
          onClick={handleEnroll}
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-[#FFB800] text-[#0D133D] font-extrabold text-xs shadow cursor-pointer"
        >
          <span>{course.isFree ? "Start Free" : "Enroll Now"}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {demoDialogElement}
      <Footer />
    </div>
  );
}
