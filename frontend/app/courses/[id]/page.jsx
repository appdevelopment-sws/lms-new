"use client";

import React, { useEffect, useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import Link from "next/link";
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
  Eye,
  HelpCircle,
  PhoneCall,
  X,
} from "lucide-react";
import { toast } from "sonner";
import TopBar from "../../sections/TopBar";
import Nav from "../../sections/Nav";
import Footer from "../../sections/Footer";
import CardPatternOverlay from "../../sections/landing/CardPatternOverlay";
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
  { id: "curriculum", label: "Curriculum" },
  { id: "requirements", label: "Prerequisites" },
  { id: "instructor", label: "Instructor" },
  { id: "reviews", label: "Student Reviews" },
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

export default function CourseDetailPage() {
  const params = useParams();
  const id = params?.id;
  const router = useRouter();

  const { isAuthenticated } = useSelector((state) => state.auth);
  const { settings } = useSelector((state) => state.appSettings || {});
  const platformSettings = usePlatformSettings();
  const displayBrand = platformSettings.platformName || brandName;

  const [course, setCourse] = useState(null);
  const [reviews, setReviews] = useState([]);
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
              (backendDoc.sections?.reduce(
                (acc, s) => acc + (s.quizzes?.length || 0),
                0
              ) || 0) + (backendDoc.summaryQuiz ? 1 : 0);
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
              target:
                backendDoc.target ||
                (backendDoc.level
                  ? `${
                      backendDoc.level.charAt(0).toUpperCase() +
                      backendDoc.level.slice(1)
                    } Level`
                  : "All Learners"),
              totalDuration: durationMinutes,
              totalLectures,
              totalQuizzes,
              totalResources,
              rating:
                typeof backendDoc.rating === "object"
                  ? backendDoc.rating?.average || 4.9
                  : backendDoc.rating || 4.9,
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
              summaryQuiz: backendDoc.summaryQuiz || null,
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
              updatedAt:
                backendDoc.updatedAt || backendDoc.createdAt || Date.now(),
              isBackend: true,
            });

            if (backendDoc.sections?.length > 0) {
              setOpenSections([backendDoc.sections[0]._id || "sec_0"]);
            }

            try {
              const revRes = await courseService.getCourseReviews(backendDoc._id);
              if (revRes?.reviews) {
                setReviews(revRes.reviews);
              }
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
              target: staticMatch.target || "All Learners",
              totalDuration: 1200,
              totalLectures: mappedSections.length * 2,
              totalQuizzes: 0,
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
              summaryQuiz: null,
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
              updatedAt: Date.now(),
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
        if (isMounted) {
          setCourse(null);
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
  }, [id, displayBrand]);

  // Keep sticky sub-nav indicator synced with visible page section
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
        const prefersReduced =
          typeof window !== "undefined" &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        videoPlayerRef.current.scrollIntoView({
          behavior: prefersReduced ? "auto" : "smooth",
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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] text-[#0D133D] flex flex-col">
        <TopBar />
        <Nav sticky />
        <main className="flex-1">
          <div className="bg-gradient-to-br from-[#021982] via-[#0428AE] to-[#0745F2] py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 animate-pulse">
              <div className="lg:col-span-7 space-y-5">
                <div className="h-6 w-48 rounded-full bg-white/15" />
                <div className="h-12 w-4/5 rounded-2xl bg-white/20" />
                <div className="h-20 w-full max-w-xl rounded-2xl bg-white/10" />
                <div className="flex gap-3 pt-2">
                  <div className="h-12 w-36 rounded-2xl bg-white/15" />
                  <div className="h-12 w-36 rounded-2xl bg-white/15" />
                  <div className="h-12 w-36 rounded-2xl bg-white/15" />
                </div>
              </div>
              <div className="lg:col-span-5">
                <div className="aspect-video rounded-3xl bg-white/15 border border-white/20" />
              </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 animate-pulse">
            <div className="lg:col-span-8 space-y-6">
              <div className="h-64 rounded-3xl bg-white border border-blue-100" />
              <div className="h-80 rounded-3xl bg-white border border-blue-100" />
            </div>
            <div className="lg:col-span-4">
              <div className="h-96 rounded-3xl bg-white border border-blue-100" />
            </div>
          </div>
        </main>
        {demoModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4 overflow-y-auto"
          onClick={() => setDemoModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Book a Free Demo"
        >
          <div
            className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-[28px] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setDemoModalOpen(false)}
              aria-label="Close demo modal"
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-slate-700 hover:text-slate-950 flex items-center justify-center shadow-md transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <CallbackSection
              isModal
              displayBrand={brandName}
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
        </div>
      )}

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
          <div className="relative overflow-hidden max-w-md w-full rounded-3xl bg-gradient-to-br from-white via-[#F4F8FF] to-[#E8F0FF] border border-blue-200/80 shadow-xl p-8 text-center">
            <CardPatternOverlay variant="showcase" accent="blue" />
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-[#0745F2]/10 text-[#0745F2] flex items-center justify-center mx-auto mb-4 border border-blue-200/70">
                <BookOpen className="h-7 w-7" />
              </div>
              <h1 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#0D133D] mb-2">
                Course Not Found
              </h1>
              <p className="text-sm text-slate-600 mb-7 leading-relaxed">
                The course you are looking for does not exist or may have been
                unlisted from the catalog.
              </p>
              <Link
                href="/courses"
                className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-xl bg-[#0745F2] hover:bg-[#0535C4] text-white text-sm font-bold shadow-lg shadow-[#0745F2]/25 transition-all"
              >
                <span>Browse All Courses</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </main>
        {demoModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4 overflow-y-auto"
          onClick={() => setDemoModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Book a Free Demo"
        >
          <div
            className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-[28px] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setDemoModalOpen(false)}
              aria-label="Close demo modal"
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-slate-700 hover:text-slate-950 flex items-center justify-center shadow-md transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <CallbackSection
              isModal
              displayBrand={brandName}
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
        </div>
      )}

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
    <div className="min-h-screen bg-[#F8FAFC] text-[#0D133D] font-sans antialiased overflow-x-clip selection:bg-[#0745F2] selection:text-white pb-24 lg:pb-0">
      <TopBar />
      <Nav sticky />

      <main>
        {/* ================================================================= */}
        {/* ROYAL BLUE ARCHITECTURAL COURSE HERO */}
        {/* ================================================================= */}
        <section className="relative bg-gradient-to-br from-[#021982] via-[#0428AE] to-[#0745F2] text-white pt-10 pb-14 sm:pt-12 sm:pb-16 overflow-hidden border-b border-white/15">
          {/* Blueprint Grid & Ambient Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:44px_44px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -left-24 w-[460px] h-[460px] rounded-full bg-[#38BDF8]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 right-6 w-[440px] h-[440px] rounded-full bg-[#0D133D]/55 blur-3xl"
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb & Share Utility Row */}
            <div className="flex items-center justify-between gap-4 mb-7 text-xs font-semibold text-blue-100/80">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-1.5 min-w-0 overflow-hidden whitespace-nowrap"
              >
                <Link
                  href="/"
                  className="hover:text-[#FFE066] transition-colors shrink-0"
                >
                  Home
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-blue-300/60 shrink-0" />
                <Link
                  href="/courses"
                  className="hover:text-[#FFE066] transition-colors shrink-0"
                >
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
              {/* Left Course Summary Flank */}
              <div className="lg:col-span-7 space-y-6">
                {/* Category & Feature Pills */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-white text-[#0D133D] shadow-sm">
                    <Sparkles className="h-3.5 w-3.5 text-[#0745F2]" />
                    <span>{course.category}</span>
                  </span>

                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/12 border border-white/20 text-blue-100 backdrop-blur-sm capitalize">
                    <Layers className="h-3.5 w-3.5 text-[#FFE066]" />
                    <span>{course.level}</span>
                  </span>

                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/12 border border-white/20 text-blue-100 backdrop-blur-sm capitalize">
                    <Globe className="h-3.5 w-3.5 text-blue-200" />
                    <span>{course.language}</span>
                  </span>

                  {course.isFree ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500 text-white shadow-sm">
                      100% Free Access
                    </span>
                  ) : hasDiscount ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#FFB800] text-[#0D133D] shadow-sm">
                      Save {course.discountPercent}%
                    </span>
                  ) : null}

                  {totalFreeLessons > 0 && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/12 border border-white/20 text-blue-100">
                      <Eye className="h-3.5 w-3.5 text-[#FFE066]" />
                      <span>{totalFreeLessons} Free Previews</span>
                    </span>
                  )}

                  {course.certificateEnabled && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/12 border border-white/20 text-blue-100">
                      <Award className="h-3.5 w-3.5 text-[#FFE066]" />
                      <span>Verified Certificate</span>
                    </span>
                  )}
                </div>

                {/* Display Heading & Description */}
                <div>
                  <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-white leading-[1.12] text-balance">
                    {course.title}
                  </h1>
                  <p className="mt-4 text-sm sm:text-base lg:text-[17px] text-blue-100/90 leading-relaxed max-w-2xl text-pretty">
                    {course.description}
                  </p>
                </div>

                {/* Frosted Glass Metric Tiles */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                  <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/18 px-3.5 py-3">
                    <div className="flex items-center gap-1.5">
                      <RatingStars rating={course.rating} tone="hero" />
                    </div>
                    <p className="mt-1 text-xs font-semibold text-white">
                      <span className="font-extrabold text-sm">
                        {Number(course.rating || 4.9).toFixed(1)}
                      </span>{" "}
                      <span className="text-blue-200/80 font-normal">
                        ({course.reviewsCount} reviews)
                      </span>
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/18 px-3.5 py-3">
                    <div className="flex items-center gap-1.5 text-[#FFE066] text-xs font-bold">
                      <Users className="h-3.5 w-3.5" />
                      <span>Learners</span>
                    </div>
                    <p className="mt-1 font-[family-name:var(--font-display)] text-sm sm:text-base font-extrabold text-white">
                      {course.enrolledCount > 0
                        ? `${course.enrolledCount.toLocaleString()}+ Enrolled`
                        : "Admissions Open"}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/18 px-3.5 py-3">
                    <div className="flex items-center gap-1.5 text-[#FFE066] text-xs font-bold">
                      <Clock className="h-3.5 w-3.5" />
                      <span>Duration</span>
                    </div>
                    <p className="mt-1 font-[family-name:var(--font-display)] text-sm sm:text-base font-extrabold text-white">
                      {course.totalDuration > 0
                        ? formatDuration(course.totalDuration)
                        : `${totalLessons} Modules`}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/18 px-3.5 py-3">
                    <div className="flex items-center gap-1.5 text-[#FFE066] text-xs font-bold">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>Updated</span>
                    </div>
                    <p className="mt-1 font-[family-name:var(--font-display)] text-sm sm:text-base font-extrabold text-white">
                      {new Date(course.updatedAt).toLocaleDateString("en-US", {
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>

                {/* Faculty Lead Byline */}
                {course.instructor && (
                  <div className="flex items-center gap-3.5 pt-2">
                    {course.instructor.profileImage ? (
                      <img
                        src={resolveMediaSrc(course.instructor.profileImage)}
                        alt={course.instructor.name}
                        className="w-11 h-11 rounded-full object-cover ring-2 ring-white/40 shrink-0"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = "/images/instructor.png";
                        }}
                      />
                    ) : (
                      <div className="w-11 h-11 rounded-full bg-white text-[#0745F2] flex items-center justify-center text-sm font-extrabold shadow-md shrink-0">
                        {course.instructor.name
                          ? course.instructor.name.charAt(0).toUpperCase()
                          : "F"}
                      </div>
                    )}
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-blue-200/80">
                        Lead Mentor &amp; Faculty
                      </p>
                      <p className="text-sm font-bold text-white">
                        {course.instructor.name || `${displayBrand} Faculty`}
                        {course.instructor.title && (
                          <span className="text-blue-100/80 font-normal ml-2">
                            · {course.instructor.title}
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Right Course Media Preview Stage */}
              <div className="lg:col-span-5" ref={videoPlayerRef}>
                <div className="relative rounded-3xl overflow-hidden bg-[#0D133D] border border-white/25 shadow-[0_30px_70px_-15px_rgba(2,10,45,0.65)] group">
                  {currentVideoUrl ? (
                    <div className="relative aspect-video bg-[#09123B]">
                      <VideoPlayer
                        key={currentVideoUrl}
                        url={resolveMediaSrc(currentVideoUrl, "")}
                        title={activePreviewTitle || course.title}
                      />
                      {activePreviewTitle && (
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-20">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-[#0745F2]/90 backdrop-blur-md text-white border border-white/25 shadow-md">
                            <PlayCircle className="w-3.5 h-3.5 text-[#FFE066]" />
                            <span className="truncate max-w-[240px]">
                              Preview: {activePreviewTitle}
                            </span>
                          </span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="relative aspect-video bg-[#09123B]">
                      <img
                        src={resolveMediaSrc(course.thumbnail)}
                        alt={course.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = "/images/smartLearning.png";
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#021982]/90 via-[#0D133D]/35 to-transparent" />

                      <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                        <button
                          type="button"
                          onClick={() => {
                            if (firstPlayableFree) {
                              setPreviewVideoUrl(firstPlayableFree.videoUrl);
                              setActivePreviewTitle(firstPlayableFree.title);
                            } else {
                              handleEnroll();
                            }
                          }}
                          className="h-16 w-16 rounded-full bg-white text-[#0745F2] hover:bg-[#FFE066] hover:text-[#0D133D] transition-all duration-200 hover:scale-110 flex items-center justify-center shadow-2xl mb-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                          aria-label={
                            firstPlayableFree
                              ? "Play free curriculum preview"
                              : "Enroll to start course"
                          }
                        >
                          <PlayCircle className="h-8 w-8" />
                        </button>
                        <span className="px-3.5 py-1 rounded-full bg-[#0D133D]/75 backdrop-blur-md border border-white/20 text-xs font-bold text-white shadow">
                          {firstPlayableFree
                            ? "Watch Curriculum Preview"
                            : "Explore Full Program"}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Bottom Media Specification Strip */}
                  <div className="px-5 py-3.5 bg-[#09123B] border-t border-white/15 flex items-center justify-between gap-3 text-xs font-semibold text-blue-100/90">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-3.5 w-3.5 text-[#FFE066] shrink-0" />
                      <span>Structured Curriculum &amp; Labs</span>
                    </div>
                    <span className="text-[#FFE066] font-bold shrink-0">
                      {totalLessons} Lessons
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* STICKY SECTION JUMP BAR */}
        {/* ================================================================= */}
        <div className="sticky top-[62px] sm:top-[68px] z-30 bg-white/95 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_8px_24px_-12px_rgba(13,19,61,0.08)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4 h-14">
              <nav
                aria-label="Course sections"
                className="flex items-center gap-6 sm:gap-8 overflow-x-auto no-scrollbar whitespace-nowrap h-full"
              >
                {SECTION_LINKS.map((sec) => {
                  const isCurrent = activeSection === sec.id;
                  return (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      aria-current={isCurrent ? "location" : undefined}
                      onClick={() => setActiveSection(sec.id)}
                      className={`relative h-full inline-flex items-center text-xs sm:text-sm font-bold shrink-0 transition-colors ${
                        isCurrent
                          ? "text-[#0745F2]"
                          : "text-slate-600 hover:text-[#0D133D]"
                      }`}
                    >
                      <span>{sec.label}</span>
                      {isCurrent && (
                        <span
                          aria-hidden="true"
                          className="absolute bottom-0 inset-x-0 h-[3px] rounded-t-full bg-[#0745F2]"
                        />
                      )}
                    </a>
                  );
                })}
              </nav>

              <div className="hidden md:flex items-center gap-2 shrink-0">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
                  <span>Admissions Open</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* MAIN BODY & STICKY ENROLLMENT SIDEBAR */}
        {/* ================================================================= */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(7,69,242,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(7,69,242,0.025)_1px,transparent_1px)] [background-size:48px_48px]"
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left Content Column (8 Cols) */}
              <div className="lg:col-span-8 space-y-8">
                {/* 1. What You Will Master */}
                <section
                  id="overview"
                  className="scroll-mt-36 relative overflow-hidden p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-white via-[#F8FAFF] to-[#EEF4FF] border border-blue-200/75 shadow-[0_14px_36px_-18px_rgba(13,19,61,0.14)]"
                >
                  <CardPatternOverlay
                    variant="showcase"
                    accent="blue"
                    showTopBar={false}
                  />

                  <div className="relative z-10">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-blue-200/60">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#0745F2] to-[#0428AE] text-white flex items-center justify-center shadow-md shadow-[#0745F2]/25">
                          <Check className="h-5 w-5 stroke-[2.5]" />
                        </div>
                        <h2 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-extrabold tracking-tight text-[#0D133D]">
                          What You Will Master
                        </h2>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-white border border-blue-200/80 text-xs font-bold text-[#0745F2] shadow-2xs">
                        {course.whatYouWillLearn?.length || 0}{" "}
                        {course.whatYouWillLearn?.length === 1
                          ? "Core Outcome"
                          : "Core Outcomes"}
                      </span>
                    </div>

                    {course.whatYouWillLearn &&
                    course.whatYouWillLearn.length > 0 ? (
                      <div
                        className={`grid grid-cols-1 gap-3.5 ${
                          course.whatYouWillLearn.length > 1
                            ? "md:grid-cols-2"
                            : ""
                        }`}
                      >
                        {course.whatYouWillLearn.map((item, idx) => {
                          const isOddTrailing =
                            course.whatYouWillLearn.length > 1 &&
                            course.whatYouWillLearn.length % 2 === 1 &&
                            idx === course.whatYouWillLearn.length - 1;
                          return (
                            <div
                              key={idx}
                              className={`flex items-start gap-3 p-4 rounded-2xl bg-white/90 border border-blue-100 hover:border-[#0745F2]/40 shadow-2xs transition-colors ${
                                isOddTrailing ? "md:col-span-2" : ""
                              }`}
                            >
                              <span className="mt-0.5 w-6 h-6 rounded-full bg-[#0745F2]/10 text-[#0745F2] flex items-center justify-center shrink-0">
                                <Check className="h-3.5 w-3.5 stroke-[3]" />
                              </span>
                              <span className="text-sm text-slate-700 leading-relaxed font-medium">
                                {item}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Comprehensive syllabus modules covering foundational
                        concepts, hands-on problem solving, and applied
                        assessments.
                      </p>
                    )}
                  </div>
                </section>

                {/* 2. Curriculum Syllabus */}
                <section
                  id="curriculum"
                  className="scroll-mt-36 p-6 sm:p-8 rounded-3xl bg-white border border-blue-200/75 shadow-[0_14px_36px_-18px_rgba(13,19,61,0.12)]"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#0745F2] to-[#0428AE] text-white flex items-center justify-center shadow-md shadow-[#0745F2]/25 shrink-0">
                        <BookOpen className="h-5 w-5" />
                      </div>
                      <div>
                        <h2 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-extrabold tracking-tight text-[#0D133D]">
                          Curriculum Syllabus
                        </h2>
                        <p className="mt-0.5 text-xs font-semibold text-slate-500">
                          {sections.length}{" "}
                          {sections.length === 1 ? "Module" : "Modules"} ·{" "}
                          {totalLessons}{" "}
                          {totalLessons === 1 ? "Lesson" : "Lessons"}
                          {course.totalQuizzes > 0
                            ? ` · ${course.totalQuizzes} ${
                                course.totalQuizzes === 1 ? "Quiz" : "Quizzes"
                              }`
                            : ""}{" "}
                          · {formatDuration(course.totalDuration || 0)} Total
                        </p>
                      </div>
                    </div>

                    {sections.length > 0 && (
                      <button
                        type="button"
                        aria-expanded={allSectionsExpanded}
                        onClick={toggleAllSections}
                        className="self-start sm:self-auto px-4 py-2 rounded-full border border-blue-200/90 bg-[#F4F7FF] hover:bg-[#E8F0FF] text-xs font-bold text-[#0745F2] transition-colors cursor-pointer"
                      >
                        {allSectionsExpanded
                          ? "Collapse All Modules"
                          : "Expand All Modules"}
                      </button>
                    )}
                  </div>

                  {sections.length === 0 ? (
                    <div className="rounded-2xl bg-[#F8FAFF] border border-blue-100 p-8 text-center">
                      <BookOpen className="h-8 w-8 text-[#0745F2] mx-auto mb-2" />
                      <p className="font-bold text-sm text-[#0D133D]">
                        Detailed syllabus modules are being finalized
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        Speak with our academic advisor for the module-by-module
                        schedule.
                      </p>
                    </div>
                  ) : (
                    <Accordion
                      type="multiple"
                      value={openSections}
                      onValueChange={setOpenSections}
                      className="space-y-3"
                    >
                      {sections.map((section, sIdx) => {
                        const secValue = section._id || `sec_${sIdx}`;
                        const sectionLessons = section.lessons || [];
                        const sectionQuizzes = section.quizzes || [];
                        const sectionResources = section.resources || [];
                        const sectionDuration = sectionLessons.reduce(
                          (acc, curr) => acc + (curr.duration || 0),
                          0
                        );

                        return (
                          <AccordionItem
                            key={secValue}
                            value={secValue}
                            className="border border-slate-200/90 rounded-2xl overflow-hidden data-[state=open]:border-[#0745F2]/50 data-[state=open]:shadow-sm transition-all"
                          >
                            <AccordionTrigger className="px-5 py-4 bg-[#F8FAFC] hover:bg-[#F4F7FF] transition-colors hover:no-underline items-center">
                              <div className="flex items-center gap-3.5 text-left w-full pr-3">
                                <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0745F2] to-[#0428AE] text-white flex items-center justify-center text-xs font-extrabold shrink-0 shadow-xs">
                                  {String(sIdx + 1).padStart(2, "0")}
                                </span>
                                <div className="flex-1 min-w-0">
                                  <span className="block font-[family-name:var(--font-display)] text-sm sm:text-base font-bold text-[#0D133D] truncate">
                                    {section.title}
                                  </span>
                                  <span className="text-xs font-medium text-slate-500">
                                    {sectionLessons.length}{" "}
                                    {sectionLessons.length === 1
                                      ? "Lesson"
                                      : "Lessons"}
                                    {sectionQuizzes.length > 0
                                      ? ` · ${sectionQuizzes.length} ${
                                          sectionQuizzes.length === 1
                                            ? "Quiz"
                                            : "Quizzes"
                                        }`
                                      : ""}
                                    {sectionResources.length > 0
                                      ? ` · ${sectionResources.length} Resources`
                                      : ""}
                                    {sectionDuration > 0
                                      ? ` · ${formatDuration(sectionDuration)}`
                                      : ""}
                                  </span>
                                </div>
                              </div>
                            </AccordionTrigger>

                            <AccordionContent className="px-4 sm:px-5 pt-2 pb-4 bg-white divide-y divide-slate-100">
                              {sectionLessons.map((lesson, lIdx) => {
                                const isAccessible = Boolean(lesson.isFree);
                                const isSelected =
                                  Boolean(previewVideoUrl) &&
                                  previewVideoUrl === lesson.videoUrl;

                                return (
                                  <button
                                    key={lesson._id || lIdx}
                                    type="button"
                                    onClick={() => handleLessonClick(lesson)}
                                    className={`w-full text-left flex items-center justify-between gap-3 py-3 px-3 rounded-xl transition-all duration-200 ${
                                      isAccessible
                                        ? isSelected
                                          ? "bg-[#EEF4FF] border border-[#0745F2]/35 text-[#0745F2] cursor-pointer"
                                          : "hover:bg-[#F8FAFF] cursor-pointer text-[#0D133D]"
                                        : "hover:bg-slate-50/70 cursor-pointer text-slate-500"
                                    }`}
                                  >
                                    <div className="flex items-center gap-3 min-w-0">
                                      <span
                                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                                          isSelected
                                            ? "bg-[#0745F2] text-white"
                                            : isAccessible
                                            ? "bg-[#0745F2]/10 text-[#0745F2]"
                                            : "bg-slate-100 text-slate-400"
                                        }`}
                                      >
                                        {isAccessible ? (
                                          <PlayCircle className="h-4 w-4" />
                                        ) : (
                                          <Lock className="h-3.5 w-3.5" />
                                        )}
                                      </span>

                                      <span
                                        className={`text-sm truncate ${
                                          isSelected
                                            ? "font-bold text-[#0745F2]"
                                            : isAccessible
                                            ? "font-semibold text-[#0D133D]"
                                            : "font-medium text-slate-600"
                                        }`}
                                      >
                                        {lesson.title}
                                      </span>
                                    </div>

                                    <div className="flex items-center gap-2.5 shrink-0">
                                      {lesson.isFree ? (
                                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                          Free Preview
                                        </span>
                                      ) : (
                                        <span className="hidden sm:inline text-[11px] font-medium text-slate-400">
                                          Enrolled
                                        </span>
                                      )}
                                      <span className="text-xs font-semibold text-slate-500 tabular-nums">
                                        {formatDuration(lesson.duration || 0)}
                                      </span>
                                    </div>
                                  </button>
                                );
                              })}

                              {sectionQuizzes.map((quiz, qIdx) => (
                                <div
                                  key={quiz._id || `quiz_${qIdx}`}
                                  className="flex items-center justify-between gap-3 py-3 px-3 text-slate-600"
                                >
                                  <div className="flex items-center gap-3 min-w-0">
                                    <span className="w-7 h-7 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                                      <HelpCircle className="h-3.5 w-3.5" />
                                    </span>
                                    <span className="text-sm font-medium text-[#0D133D] truncate">
                                      {quiz.title}
                                    </span>
                                  </div>
                                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200 shrink-0">
                                    {quiz.questions?.length || 0} Questions
                                  </span>
                                </div>
                              ))}

                              {sectionResources.map((resItem, rIdx) => (
                                <div
                                  key={resItem._id || `res_${rIdx}`}
                                  className="flex items-center justify-between gap-3 py-3 px-3 text-slate-600"
                                >
                                  <div className="flex items-center gap-3 min-w-0">
                                    <span className="w-7 h-7 rounded-full bg-[#0745F2]/10 text-[#0745F2] flex items-center justify-center shrink-0">
                                      <FileText className="h-3.5 w-3.5" />
                                    </span>
                                    <span className="text-sm font-medium text-[#0D133D] truncate">
                                      {resItem.title}
                                    </span>
                                  </div>
                                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase bg-[#F4F7FF] text-[#0745F2] border border-blue-200/80 shrink-0">
                                    {resItem.type || "Resource"}
                                  </span>
                                </div>
                              ))}
                            </AccordionContent>
                          </AccordionItem>
                        );
                      })}
                    </Accordion>
                  )}
                </section>

                {/* 3. Prerequisites & Requirements */}
                <section
                  id="requirements"
                  className="scroll-mt-36 p-6 sm:p-8 rounded-3xl bg-white border border-blue-200/75 shadow-[0_14px_36px_-18px_rgba(13,19,61,0.12)]"
                >
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#0745F2] to-[#0428AE] text-white flex items-center justify-center shadow-md shadow-[#0745F2]/25 shrink-0">
                      <Shield className="h-5 w-5" />
                    </div>
                    <h2 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-extrabold tracking-tight text-[#0D133D]">
                      Prerequisites &amp; Requirements
                    </h2>
                  </div>

                  {course.requirements && course.requirements.length > 0 ? (
                    <ul className="space-y-3">
                      {course.requirements.map((req, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F8FAFF] border border-blue-100/80"
                        >
                          <span className="w-2 h-2 rounded-full bg-[#0745F2] mt-2 shrink-0" />
                          <span className="text-sm text-slate-700 leading-relaxed font-medium">
                            {req}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Basic computer literacy and curiosity to learn. No prior
                      advanced domain experience required.
                    </p>
                  )}
                </section>

                {/* 4. Lead Faculty */}
                {course.instructor && (
                  <section
                    id="instructor"
                    className="scroll-mt-36 relative overflow-hidden p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-white via-[#F6F9FF] to-[#EBF2FF] border border-blue-200/75 shadow-[0_14px_36px_-18px_rgba(13,19,61,0.12)]"
                  >
                    <CardPatternOverlay
                      variant="tile"
                      accent="blue"
                      showTopBar={false}
                    />

                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-blue-200/60">
                        <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#0745F2] to-[#0428AE] text-white flex items-center justify-center shadow-md shadow-[#0745F2]/25 shrink-0">
                          <Users className="h-5 w-5" />
                        </div>
                        <h2 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-extrabold tracking-tight text-[#0D133D]">
                          Lead Faculty
                        </h2>
                      </div>

                      <div className="flex flex-col sm:flex-row items-start gap-5">
                        {course.instructor.profileImage ? (
                          <img
                            src={resolveMediaSrc(course.instructor.profileImage)}
                            alt={course.instructor.name}
                            className="w-20 h-20 rounded-2xl object-cover shadow-lg ring-2 ring-white shrink-0"
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = "/images/instructor.png";
                            }}
                          />
                        ) : (
                          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#021982] via-[#0428AE] to-[#0745F2] text-white flex items-center justify-center text-2xl font-extrabold shrink-0 shadow-lg shadow-[#0745F2]/25">
                            {course.instructor.name
                              ? course.instructor.name.charAt(0).toUpperCase()
                              : "F"}
                          </div>
                        )}

                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-extrabold text-[#0D133D]">
                              {course.instructor.name || `${displayBrand} Faculty`}
                            </h3>
                            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#0745F2]/10 text-[#0745F2] border border-[#0745F2]/20">
                              Verified Mentor
                            </span>
                          </div>

                          <p className="text-xs font-bold uppercase tracking-wider text-[#0745F2]">
                            {course.instructor.title ||
                              "Senior Educator & Industry Practitioner"}
                          </p>

                          <p className="text-sm text-slate-600 leading-relaxed pt-1">
                            {course.instructor.bio ||
                              "Devoted to conceptual clarity, practical project mentorship, and empowering learners to build job-ready mastery."}
                          </p>
                        </div>
                      </div>
                    </div>
                  </section>
                )}

                {/* 5. Student Reviews & Feedback */}
                <section
                  id="reviews"
                  className="scroll-mt-36 p-6 sm:p-8 rounded-3xl bg-white border border-blue-200/75 shadow-[0_14px_36px_-18px_rgba(13,19,61,0.12)]"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7 pb-4 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#0745F2] to-[#0428AE] text-white flex items-center justify-center shadow-md shadow-[#0745F2]/25 shrink-0">
                        <Star className="h-5 w-5" />
                      </div>
                      <h2 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-extrabold tracking-tight text-[#0D133D]">
                        Student Reviews &amp; Feedback
                      </h2>
                    </div>

                    <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-[#FFFDF6] border border-amber-200/90 self-start sm:self-auto">
                      <RatingStars rating={course.rating} />
                      <span className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#0D133D]">
                        {Number(course.rating || 4.9).toFixed(1)}
                      </span>
                      <span className="text-xs font-semibold text-slate-500">
                        / 5.0
                      </span>
                    </div>
                  </div>

                  {reviews.length > 0 ? (
                    <div className="space-y-5 divide-y divide-slate-100">
                      {reviews.map((rev) => (
                        <div key={rev.id || rev._id} className="pt-5 first:pt-0">
                          <div className="flex items-center justify-between gap-3 mb-2.5">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0745F2] to-[#0428AE] text-white flex items-center justify-center text-xs font-extrabold shrink-0">
                                {rev.user?.name
                                  ? rev.user.name.charAt(0).toUpperCase()
                                  : "S"}
                              </div>
                              <div>
                                <h4 className="text-sm font-bold text-[#0D133D]">
                                  {rev.user?.name || "Verified Learner"}
                                </h4>
                                <span className="text-xs text-slate-500">
                                  {new Date(
                                    rev.date || rev.createdAt || Date.now()
                                  ).toLocaleDateString("en-US", {
                                    month: "short",
                                    day: "numeric",
                                    year: "numeric",
                                  })}
                                </span>
                              </div>
                            </div>

                            <RatingStars rating={rev.rating || 5} />
                          </div>

                          <p className="text-sm text-slate-600 leading-relaxed pl-[52px]">
                            {rev.comment}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-10 px-4 bg-[#F8FAFF] rounded-2xl border border-blue-100">
                      <div className="w-12 h-12 rounded-2xl bg-amber-50 text-[#F59E0B] border border-amber-200/80 flex items-center justify-center mx-auto mb-3">
                        <Star className="h-6 w-6 fill-current" />
                      </div>
                      <p className="font-[family-name:var(--font-display)] text-base font-extrabold text-[#0D133D]">
                        Be the First to Review
                      </p>
                      <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-sm mx-auto">
                        Enroll today and share your learning experience with the{" "}
                        {displayBrand} community.
                      </p>
                    </div>
                  )}
                </section>

                {/* 6. Program Specifications & Skills Cloud */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-6 rounded-3xl bg-white border border-blue-200/75 shadow-[0_14px_36px_-18px_rgba(13,19,61,0.12)] space-y-4">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0745F2] pb-2.5 border-b border-slate-100">
                      Program Specifications
                    </h3>

                    <dl className="space-y-3 text-xs sm:text-[13px]">
                      <div className="flex justify-between items-center gap-2">
                        <dt className="text-slate-500 font-medium">
                          Skill Level
                        </dt>
                        <dd className="font-bold text-[#0D133D] capitalize">
                          {course.level}
                        </dd>
                      </div>
                      <div className="flex justify-between items-center gap-2">
                        <dt className="text-slate-500 font-medium">Language</dt>
                        <dd className="font-bold text-[#0D133D] capitalize">
                          {course.language}
                        </dd>
                      </div>
                      <div className="flex justify-between items-center gap-2">
                        <dt className="text-slate-500 font-medium">Lessons</dt>
                        <dd className="font-bold text-[#0D133D]">
                          {totalLessons}
                        </dd>
                      </div>
                      <div className="flex justify-between items-center gap-2">
                        <dt className="text-slate-500 font-medium">
                          Enrolled Learners
                        </dt>
                        <dd className="font-bold text-[#0D133D]">
                          {(course.enrolledCount || 0).toLocaleString()}
                        </dd>
                      </div>
                      <div className="flex justify-between items-center gap-2">
                        <dt className="text-slate-500 font-medium">
                          Certificate
                        </dt>
                        <dd className="font-bold text-[#0745F2]">
                          {course.certificateEnabled ? "Included" : "No"}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {course.tags && course.tags.length > 0 ? (
                    <div className="p-6 rounded-3xl bg-white border border-blue-200/75 shadow-[0_14px_36px_-18px_rgba(13,19,61,0.12)] space-y-4">
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0745F2] pb-2.5 border-b border-slate-100">
                        Skills &amp; Topics Covered
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {course.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#F4F7FF] text-[#0745F2] border border-blue-200/80"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="p-6 rounded-3xl bg-gradient-to-br from-[#021982] via-[#0428AE] to-[#0745F2] text-white shadow-lg flex flex-col justify-between gap-4">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#FFE066]">
                          Career Guidance
                        </span>
                        <h3 className="font-[family-name:var(--font-display)] text-lg font-extrabold mt-1">
                          Need Syllabus Counseling?
                        </h3>
                        <p className="text-xs text-blue-100/90 mt-1.5 leading-relaxed">
                          Talk to an academic advisor at {displayBrand} for batch
                          schedules and scholarship eligibility.
                        </p>
                      </div>
                      <Link
                        href="/admission"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#0D133D] hover:bg-blue-50 text-xs font-bold transition-colors"
                      >
                        <span>Check Admission Eligibility</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#0745F2]" />
                      </Link>
                    </div>
                  )}
                </div>
              </div>

              {/* =============================================================== */}
              {/* RIGHT STICKY ENROLLMENT SIDEBAR (4 Cols) */}
              {/* =============================================================== */}
              <aside className="lg:col-span-4 lg:sticky lg:top-[132px]">
                <div className="rounded-3xl bg-white border border-blue-200/80 shadow-[0_24px_56px_-18px_rgba(7,69,242,0.22)] overflow-hidden">
                  {/* Royal Blue Pricing Header */}
                  <div className="relative p-6 bg-gradient-to-br from-[#021982] via-[#0428AE] to-[#0745F2] text-white overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:28px_28px]"
                    />
                    <div className="relative z-10">
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-blue-200">
                        Program Tuition &amp; Access
                      </span>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 mt-1.5">
                        <div className="flex items-baseline gap-2.5">
                          {course.isFree || course.price === 0 ? (
                            <span className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-white">
                              100% Free
                            </span>
                          ) : (
                            <>
                              <span className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-white">
                                {currencySymbol}
                                {displayPriceValue?.toLocaleString()}
                              </span>
                              {hasDiscount && (
                                <span className="text-sm text-blue-200/80 line-through">
                                  {currencySymbol}
                                  {course.price?.toLocaleString()}
                                </span>
                              )}
                            </>
                          )}
                        </div>

                        {hasDiscount && (
                          <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-[#FFB800] text-[#0D133D] shadow-sm">
                            Save {course.discountPercent}%
                          </span>
                        )}
                      </div>

                      <p className="mt-2 text-xs text-blue-100/90 font-medium">
                        Full lifetime access, mentor support &amp; curriculum
                        updates
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons & Feature Checklist */}
                  <div className="p-6 space-y-5">
                    <div className="space-y-2.5">
                      <button
                        type="button"
                        onClick={handleEnroll}
                        className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#0745F2] hover:bg-[#0535C4] text-white text-sm font-bold shadow-[0_12px_28px_-8px_rgba(7,69,242,0.5)] hover:-translate-y-0.5 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#0745F2]"
                      >
                        <span>
                          {course.isFree
                            ? "Start Learning Free"
                            : "Enroll in Course"}
                        </span>
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setDemoSubmitted(false);
                          setDemoForm((prev) => ({
                            ...prev,
                            course: course.title || "",
                            remarks: `I want to book a free demo for ${course.title || "this course"}.`,
                          }));
                          setDemoModalOpen(true);
                        }}
                        className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl border border-blue-200/90 bg-[#F8FAFF] hover:bg-[#EEF4FF] text-[#0D133D] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                      >
                        <PlayCircle className="w-4 h-4 text-[#0745F2]" />
                        <span>Book a Free Demo</span>
                      </button>
                    </div>

                    {/* Guarantee Banner */}
                    <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#F4F7FF] border border-blue-200/70 text-xs text-slate-700">
                      <ShieldCheck className="h-5 w-5 text-[#0745F2] shrink-0" />
                      <span>
                        <strong className="text-[#0D133D]">
                          30-Day Money-Back Guarantee.
                        </strong>{" "}
                        Risk-free enrollment.
                      </span>
                    </div>

                    {/* Includes List */}
                    <div className="space-y-3 pt-2 border-t border-slate-100">
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                        This Program Includes
                      </h3>

                      <ul className="space-y-2.5 text-xs sm:text-[13px] text-slate-700 font-medium">
                        <li className="flex items-center gap-2.5">
                          <span className="w-7 h-7 rounded-lg bg-[#0745F2]/10 text-[#0745F2] flex items-center justify-center shrink-0">
                            <Clock className="h-3.5 w-3.5" />
                          </span>
                          <span>
                            {formatDuration(course.totalDuration || 0)} Video
                            &amp; Guided Lessons
                          </span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span className="w-7 h-7 rounded-lg bg-[#0745F2]/10 text-[#0745F2] flex items-center justify-center shrink-0">
                            <FileText className="h-3.5 w-3.5" />
                          </span>
                          <span>
                            {totalLessons} Structured Modules &amp; Practice
                            Labs
                          </span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span className="w-7 h-7 rounded-lg bg-[#0745F2]/10 text-[#0745F2] flex items-center justify-center shrink-0">
                            <Download className="h-3.5 w-3.5" />
                          </span>
                          <span>Downloadable Notes &amp; Project Files</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span className="w-7 h-7 rounded-lg bg-[#0745F2]/10 text-[#0745F2] flex items-center justify-center shrink-0">
                            <Smartphone className="h-3.5 w-3.5" />
                          </span>
                          <span>Mobile, Tablet &amp; Desktop Access</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span className="w-7 h-7 rounded-lg bg-[#0745F2]/10 text-[#0745F2] flex items-center justify-center shrink-0">
                            <Zap className="h-3.5 w-3.5" />
                          </span>
                          <span>Dedicated Mentor &amp; Doubt Support</span>
                        </li>
                        {course.certificateEnabled && (
                          <li className="flex items-center gap-2.5">
                            <span className="w-7 h-7 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                              <Award className="h-3.5 w-3.5" />
                            </span>
                            <span>Verifiable Completion Certificate</span>
                          </li>
                        )}
                      </ul>
                    </div>

                    <div className="pt-2 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={handleShare}
                        className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-slate-200 hover:border-blue-300 hover:bg-[#F8FAFF] text-xs font-bold text-[#0D133D] transition-colors cursor-pointer"
                      >
                        <Share2 className="h-3.5 w-3.5 text-[#0745F2]" />
                        <span>Share Course Link</span>
                      </button>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </main>

      {/* ================================================================= */}
      {/* MOBILE STICKY BOTTOM ACTION DOCK */}
      {/* ================================================================= */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#021982]/95 backdrop-blur-xl border-t border-white/15 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom,0px))] shadow-[0_-10px_30px_-10px_rgba(2,10,45,0.45)]">
        <div className="flex items-center justify-between gap-4 max-w-lg mx-auto">
          <div>
            <span className="text-[11px] font-semibold text-blue-200 block">
              Program Fee
            </span>
            <div className="font-[family-name:var(--font-display)] text-xl font-extrabold text-white">
              {course.isFree || course.price === 0 ? (
                "100% Free"
              ) : (
                <>
                  {currencySymbol}
                  {displayPriceValue?.toLocaleString()}
                </>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={handleEnroll}
            className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-[#FFB800] hover:bg-[#F59E0B] text-[#0D133D] font-extrabold text-xs sm:text-sm shadow-lg transition-colors cursor-pointer"
          >
            <span>
              {course.isFree ? "Start Learning Free" : "Enroll in Course"}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {demoModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4 overflow-y-auto"
          onClick={() => setDemoModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Book a Free Demo"
        >
          <div
            className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-[28px] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setDemoModalOpen(false)}
              aria-label="Close demo modal"
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-slate-700 hover:text-slate-950 flex items-center justify-center shadow-md transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <CallbackSection
              isModal
              displayBrand={brandName}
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
        </div>
      )}

      <Footer />
    </div>
  );
}
