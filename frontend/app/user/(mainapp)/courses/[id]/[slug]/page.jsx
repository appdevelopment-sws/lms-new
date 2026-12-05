"use client";

import { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Star,
  Clock,
  CheckCircle,
  PlayCircle,
  Lock,
  BookOpen,
  Users,
  Award,
  Globe,
  Calendar,
  Zap,
  Share2,
  Download,
  Shield,
  ChevronRight,
  ChevronDown,
  Sparkles,
  Layers,
  ArrowRight,
  ShieldCheck,
  Check,
  Eye,
  Info,
  Maximize2,
  FileText,
  Smartphone,
  ExternalLink,
} from "lucide-react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  getCourseById,
  getCourseReviews,
} from "@/lib/store/features/courseSlice";
import { VideoPlayer } from "@/components/videoPlayer";
import {
  checkCourseAccess,
  enrollInCourse,
} from "@/lib/store/features/enrollmentSlice";
import { toast } from "sonner";
import { getMediaUrl } from "@/app/utils/getAssetsUrl";
import { enrollmentService } from "@/services/user/enrollment.service";

const CourseById = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const router = useRouter();

  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const { settings } = useSelector((state) => state.appSettings);
  const {
    currentCourse,
    status,
    error,
    reviews = [],
    reviewsStatus,
  } = useSelector((state) => state.course);
  const { courseAccess } = useSelector((state) => state.enrollment);

  const [previewVideoUrl, setPreviewVideoUrl] = useState("");
  const [activePreviewTitle, setActivePreviewTitle] = useState("");
  const [isEnrolling, setIsEnrolling] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [openSections, setOpenSections] = useState([]);
  const [activeTab, setActiveTab] = useState("overview");

  const videoPlayerRef = useRef(null);

  useEffect(() => {
    if (id) {
      dispatch(getCourseById(id));
    }
  }, [dispatch, id]);

  useEffect(() => {
    if (currentCourse?._id || id) {
      dispatch(getCourseReviews({ courseId: id, page: 1, limit: 10 }));
    }
  }, [dispatch, id, currentCourse?._id]);

  useEffect(() => {
    if (isAuthenticated && currentCourse) {
      dispatch(checkCourseAccess(id));
    }
  }, [dispatch, id, isAuthenticated, currentCourse]);

  // Open first section by default once course loads
  useEffect(() => {
    if (currentCourse?.sections && currentCourse.sections.length > 0 && openSections.length === 0) {
      setOpenSections([currentCourse.sections[0]._id]);
    }
  }, [currentCourse?.sections]);

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (document.querySelector("#razorpay-sdk")) {
        resolve(true);
        return;
      }

      const script = document.createElement("script");
      script.id = "razorpay-sdk";
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const generateOrderId = async () => {
    try {
      const loaded = await loadRazorpayScript();
      if (!loaded) {
        throw new Error("Razorpay SDK failed to load. Check your network.");
      }

      const priceToCharge = currentCourse?.discountPrice ?? currentCourse?.price ?? 0;
      const orderData = {
        amount: Math.round(priceToCharge * 100),
        currency: "INR",
        receiptId: `receipt_${user?._id || "anon"}_${Date.now()}`.slice(0, 40),
      };

      const response = await enrollmentService.createRazorPayOrder(orderData);
      if (!response.success) {
        throw new Error(response.error || "Failed to create order");
      }

      const options = {
        key: response.razorPayKey,
        amount: response.amount,
        currency: response.currency,
        name: settings?.platformName || "LMS Platform",
        description: currentCourse.title || "Course Enrollment",
        order_id: response.orderId,
        handler: async function (res) {
          try {
            const enrollmentData = {
              paymentMethod: "razorpay",
              transactionId: res.razorpay_payment_id,
              paymentStatus: "completed",
            };

            await dispatch(
              enrollInCourse({
                courseId: id,
                paymentData: enrollmentData,
              })
            ).unwrap();

            toast.success("Payment verified! Welcome to the course.");
            router.push(`/user/mycourses/learning/${id}`);
          } catch (err) {
            console.error(err);
            toast.error("Error verifying payment");
          }
        },
        prefill: {
          name: user?.name || "Guest",
          email: user?.email || "guest@example.com",
          contact: user?.phoneNumber || "9999999999",
        },
        theme: { color: "#0A0B0D" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

      return response.orderId;
    } catch (error) {
      console.error("Order creation failed:", error);
      throw error;
    }
  };

  const handleEnrollment = async () => {
    if (!isAuthenticated) {
      toast.error("Please login to enroll in this course");
      router.push("/user/login");
      return;
    }

    if (courseAccess?.hasAccess) {
      router.push(`/user/mycourses/learning/${id}`);
      return;
    }

    if (!currentCourse) return;
    setIsEnrolling(true);

    try {
      const isFree = currentCourse.isFree || currentCourse.price === 0;
      const enrollmentData = {
        paymentMethod: isFree ? "free" : "stripe",
        transactionId: isFree ? undefined : `static_txn_${Date.now()}`,
        paymentStatus: "completed",
      };

      await dispatch(
        enrollInCourse({
          courseId: id,
          paymentData: enrollmentData,
        })
      ).unwrap();

      toast.success("Successfully enrolled in the course!");
      router.push(`/user/mycourses/learning/${id}`);
    } catch (error) {
      toast.error(error.message || "Failed to enroll in course");
    } finally {
      setIsEnrolling(false);
    }
  };

  const buyCourse = async () => {
    setIsProcessing(true);
    try {
      const orderId = await generateOrderId();
      if (!orderId) {
        throw new Error("Failed to generate order ID");
      }
    } catch (error) {
      console.error("Order placement failed:", error);
      toast.error("Order placement failed. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleLessonClick = (lesson) => {
    if (!lesson.videoUrl?.trim()) {
      toast.info(lesson.description || `${lesson.day ? `${lesson.day}: ` : ""}${lesson.title} (Syllabus topic)`);
      return;
    }
    if (lesson.isFree || courseAccess?.hasAccess) {
      setPreviewVideoUrl(lesson.videoUrl);
      setActivePreviewTitle(lesson.title);

      if (videoPlayerRef.current) {
        videoPlayerRef.current.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }
    } else {
      toast.info("This lesson is locked. Enroll now to get full access.");
    }
  };

  const handleShare = () => {
    if (typeof window !== "undefined") {
      const url = window.location.href;
      navigator.clipboard.writeText(url).then(() => {
        toast.success("Course link copied to clipboard!");
      });
    }
  };

  const toggleAllSections = () => {
    if (!currentCourse?.sections) return;
    if (openSections.length === currentCourse.sections.length) {
      setOpenSections([]);
    } else {
      setOpenSections(currentCourse.sections.map((s) => s._id));
    }
  };

  const getEnrollmentButtonProps = () => {
    if (!isAuthenticated) {
      return {
        text: "Login to Enroll",
        disabled: false,
        onClick: () => router.push("/user/login"),
      };
    }

    if (courseAccess?.hasAccess) {
      return {
        text: "Go to Learning Dashboard",
        disabled: false,
        onClick: () => router.push(`/user/mycourses/learning/${id}`),
      };
    }

    const isFree = currentCourse?.isFree || currentCourse?.price === 0;
    if (isFree) {
      return {
        text: isEnrolling ? "Enrolling..." : "Enroll Free of Charge",
        disabled: isEnrolling,
        onClick: handleEnrollment,
      };
    }

    return {
      text: isProcessing || isEnrolling ? "Processing Order..." : "Enroll in Course",
      disabled: isProcessing || isEnrolling,
      onClick: buyCourse,
    };
  };

  const renderStars = (rating = 0, tone = "light") => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating)
            ? tone === "hero"
              ? "text-[#FFE066] fill-[#FFE066]"
              : "text-[#F59E0B] fill-[#F59E0B]"
            : tone === "hero"
            ? "text-white/25"
            : "text-slate-200 fill-slate-200"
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

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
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
      </div>
    );
  }

  if (status === "failed") {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center p-8 rounded-3xl bg-white border border-slate-200 shadow-xl">
          <div className="w-14 h-14 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-center mx-auto mb-4 text-red-600">
            <Info className="h-7 w-7" />
          </div>
          <h2 className="text-xl font-extrabold text-[#0D133D] mb-2">
            Unable to Retrieve Course
          </h2>
          <p className="text-sm text-slate-600 mb-6">{error || "The requested curriculum could not be loaded."}</p>
          <Button
            onClick={() => router.push("/user/dashboard")}
            className="w-full bg-[#0745F2] hover:bg-[#0D133D] text-white font-bold rounded-xl"
          >
            Return to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  if (!currentCourse) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center p-8 rounded-3xl bg-white border border-slate-200 shadow-xl">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center mx-auto mb-4 text-[#0745F2]">
            <BookOpen className="h-7 w-7" />
          </div>
          <h2 className="text-xl font-extrabold text-[#0D133D] mb-2">
            Course Not Found
          </h2>
          <p className="text-sm text-slate-600 mb-6">
            The course you are looking for does not exist or may have been unlisted.
          </p>
          <Button
            onClick={() => router.push("/user/dashboard")}
            className="w-full bg-[#0745F2] hover:bg-[#0D133D] text-white font-bold rounded-xl"
          >
            Explore Available Courses
          </Button>
        </div>
      </div>
    );
  }

  const buttonProps = getEnrollmentButtonProps();
  const sections = currentCourse.sections || [];
  const totalLessons = sections.reduce(
    (sum, s) => sum + (s.lessons?.length || 0),
    0
  );
  const totalFreeLessons = sections.reduce(
    (acc, section) =>
      acc + (section.lessons?.filter((l) => l.isFree)?.length || 0),
    0
  );
  const whatYouWillLearn = currentCourse.whatYouWillLearn || [];
  const requirements = currentCourse.requirements || [];
  const categoryName =
    typeof currentCourse.category === "object"
      ? currentCourse.category?.name
      : currentCourse.category || "Development";

  const currencySymbol = settings?.currency?.symbol || "₹";
  const hasDiscount =
    currentCourse.discountPrice &&
    currentCourse.price &&
    currentCourse.discountPrice < currentCourse.price;

  const discountPercentage = hasDiscount
    ? Math.round(
        ((currentCourse.price - currentCourse.discountPrice) /
          currentCourse.price) *
          100
      )
    : 0;

  // Active video source: clicked preview -> course intro -> first free lesson
  const currentVideoUrl =
    previewVideoUrl ||
    currentCourse.introVideo ||
    sections.flatMap((s) => s.lessons || []).find((l) => l.isFree)?.videoUrl;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0D133D] font-sans antialiased selection:bg-[#0745F2] selection:text-white pb-24 lg:pb-0">
      {/* ========================================================================= */}
      {/* PRAMIL ACADEMY ROYAL BLUE HERO SECTION */}
      {/* ========================================================================= */}
      <section className="relative bg-gradient-to-br from-[#021982] via-[#0428AE] to-[#0745F2] text-white pt-8 pb-14 md:pb-20 overflow-hidden">
        {/* Subtle Geometric Grid Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-45"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -left-24 w-[420px] h-[420px] rounded-full bg-[#38BDF8]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 right-6 w-[380px] h-[380px] rounded-full bg-[#FFB800]/20 blur-3xl"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb & Navigation */}
          <div className="flex items-center justify-between gap-4 mb-8 text-xs font-semibold text-blue-100/85">
            <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
              <Link
                href="/user/dashboard"
                className="hover:text-[#FFE066] transition-colors"
              >
                Academy
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-blue-300/60 shrink-0" />
              <Link
                href="/user/dashboard"
                className="hover:text-[#FFE066] transition-colors"
              >
                {categoryName}
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-blue-300/60 shrink-0" />
              <span className="text-white truncate max-w-[200px] sm:max-w-xs">
                {currentCourse.title}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={handleShare}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-all text-xs font-semibold backdrop-blur-md cursor-pointer"
                title="Share Course"
              >
                <Share2 className="h-3.5 w-3.5 text-[#FFE066]" />
                <span className="hidden sm:inline">Share</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Content Flank */}
            <div className="lg:col-span-7 space-y-6">
              {/* Status and Capability Badges */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#FFB800] text-[#0D133D] shadow-sm">
                  <Layers className="h-3 w-3" />
                  {currentCourse.level || "All Levels"}
                </span>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 border border-white/20 text-white backdrop-blur-sm">
                  <Globe className="h-3 w-3 text-[#FFE066]" />
                  {currentCourse.language || "English"}
                </span>

                {courseAccess?.hasAccess ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500 text-white shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                    Enrolled
                  </span>
                ) : totalFreeLessons > 0 ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 border border-white/20 text-white backdrop-blur-sm">
                    <Eye className="h-3 w-3 text-[#FFE066]" />
                    {totalFreeLessons} Free Previews
                  </span>
                ) : null}

                {currentCourse.certificateEnabled && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 border border-white/20 text-white backdrop-blur-sm">
                    <Award className="h-3 w-3 text-[#FFE066]" />
                    Verified Certificate
                  </span>
                )}
              </div>

              {/* Course Title */}
              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.12]">
                  {currentCourse.title}
                </h1>
                <p className="mt-4 text-base sm:text-lg text-blue-100/90 font-normal leading-relaxed max-w-2xl line-clamp-3">
                  {currentCourse.description}
                </p>
                {currentCourse.description && currentCourse.description.length > 180 && (
                  <a
                    href="#overview"
                    className="inline-block mt-1.5 text-xs font-bold text-[#FFE066] hover:underline"
                  >
                    Read full description &darr;
                  </a>
                )}
              </div>

              {/* Course Metrics Ribbon */}
              <div className="flex flex-wrap items-center gap-6 pt-4 text-sm text-blue-100 border-t border-white/15">
                <div className="flex items-center gap-2">
                  <div className="flex items-center">
                    {renderStars(currentCourse?.rating?.average || 0, "hero")}
                  </div>
                  <span className="font-bold text-white text-base">
                    {Number(currentCourse?.rating?.average || 0).toFixed(1)}
                  </span>
                  <span className="text-blue-200/80">
                    ({currentCourse?.rating?.count || 0})
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-[#FFE066]" />
                  <span>
                    {(currentCourse?.enrolledUsers?.length || 0).toLocaleString()} learners
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#FFE066]" />
                  <span>{formatDuration(currentCourse.totalDuration || 0)}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-[#FFE066]" />
                  <span>
                    Updated{" "}
                    {new Date(
                      currentCourse.updatedAt || currentCourse.createdAt || Date.now()
                    ).toLocaleDateString("en-US", {
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </div>
              </div>

              {/* Instructor Lead Byline */}
              {currentCourse.instructor && (
                <div className="flex items-center gap-3 pt-2">
                  <div className="w-10 h-10 rounded-full bg-[#FFB800] text-[#0D133D] flex items-center justify-center text-sm font-extrabold uppercase shadow-md">
                    {currentCourse.instructor.name
                      ? currentCourse.instructor.name.charAt(0)
                      : "I"}
                  </div>
                  <div>
                    <div className="text-[11px] uppercase font-bold tracking-wider text-blue-200/80">
                      Mentor & Lead Faculty
                    </div>
                    <div className="text-sm font-bold text-white">
                      {currentCourse.instructor.name || "Lead Faculty"}
                      {currentCourse.instructor.title && (
                        <span className="text-blue-100/80 font-normal ml-2">
                          · {currentCourse.instructor.title}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right Media Preview Flank */}
            <div className="lg:col-span-5" ref={videoPlayerRef}>
              <div className="relative rounded-3xl overflow-hidden bg-white/10 backdrop-blur-xl border border-white/25 p-2.5 shadow-[0_32px_70px_-15px_rgba(2,25,130,0.55)] group">
                <div className="relative rounded-2xl overflow-hidden bg-[#0D133D]">
                  {currentVideoUrl ? (
                    <div className="relative aspect-video bg-[#0D133D]">
                      <VideoPlayer
                        url={getMediaUrl(currentVideoUrl)}
                        title={activePreviewTitle || currentCourse.title}
                        className="w-full h-full object-cover"
                      />
                      {activePreviewTitle && (
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-20">
                          <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#0D133D]/85 backdrop-blur-md text-white border border-white/20">
                            Now Playing: {activePreviewTitle}
                          </span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="relative aspect-video">
                      {currentCourse.thumbnail ? (
                        <Image
                          unoptimized
                          fill
                          src={getMediaUrl(currentCourse.thumbnail)}
                          alt={currentCourse.title}
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[#021982] to-[#0D133D] flex items-center justify-center">
                          <BookOpen className="h-12 w-12 text-blue-200/60" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0D133D]/85 via-[#0D133D]/25 to-transparent" />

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
                              toast.info("Enroll in this course to start watching lessons.");
                            }
                          }}
                          className="h-16 w-16 rounded-full bg-[#FFB800] text-[#0D133D] hover:bg-[#FFE066] transition-all transform hover:scale-110 flex items-center justify-center shadow-xl mb-3 cursor-pointer"
                          aria-label="Preview Course"
                        >
                          <PlayCircle className="h-8 w-8 ml-0.5" />
                        </button>
                        <span className="px-4 py-1 rounded-full bg-white text-[#0D133D] text-xs font-extrabold shadow-lg">
                          Watch Curriculum Preview
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Bottom Media Bar */}
                  <div className="px-4 py-3 bg-[#0D133D]/90 border-t border-white/10 flex items-center justify-between text-xs font-medium text-blue-100">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-3.5 w-3.5 text-[#FFB800]" />
                      <span>HD Video Lessons</span>
                    </div>
                    <span className="text-[#FFE066] font-semibold">Full Lifetime Access</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* STICKY SUB-NAV BAR */}
      {/* ========================================================================= */}
      <div className="sticky top-16 z-30 bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 overflow-x-auto">
            <nav className="flex space-x-7 text-sm font-medium shrink-0">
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
                  className={`relative py-4 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                    activeTab === tab.id
                      ? "text-[#0745F2]"
                      : "text-slate-500 hover:text-[#0D133D]"
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0745F2] rounded-full" />
                  )}
                </button>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-4 shrink-0">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                  courseAccess?.hasAccess
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-blue-50 text-[#0745F2] border border-blue-200"
                }`}
              >
                {courseAccess?.hasAccess ? "Status: Enrolled" : "Admission Open"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MAIN BODY: CURRICULUM, OVERVIEW & STICKY CHECKOUT SIDEBAR */}
      {/* ========================================================================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Course Content Flank (8 Cols) */}
          <div className="lg:col-span-8 space-y-8">
            {/* Overview / What You'll Learn Section */}
            <section
              id="overview"
              className="scroll-mt-36 p-6 sm:p-8 rounded-2xl bg-white border border-slate-200/90 shadow-sm"
            >
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-xl bg-blue-50 text-[#0745F2] border border-blue-100 flex items-center justify-center font-bold text-sm">
                    ✓
                  </div>
                  <h2 className="text-xl font-extrabold tracking-tight text-[#0D133D]">
                    What You Will Master
                  </h2>
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  {whatYouWillLearn.length} Core Objectives
                </span>
              </div>

              {currentCourse.description && (
                <p className="mb-6 text-sm sm:text-base text-slate-600 leading-relaxed whitespace-pre-line">
                  {currentCourse.description}
                </p>
              )}

              {whatYouWillLearn.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {whatYouWillLearn.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/70 hover:border-blue-200 transition-colors"
                    >
                      <div className="mt-0.5 w-5 h-5 rounded-full bg-[#0745F2] text-white flex items-center justify-center shrink-0">
                        <Check className="h-3 w-3 stroke-[3]" />
                      </div>
                      <span className="text-sm text-slate-700 leading-relaxed font-medium">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500">
                  Comprehensive syllabus modules covering core principles and applied problem solving.
                </p>
              )}
            </section>

            {/* Course Curriculum Syllabus Section */}
            <section
              id="curriculum"
              className="scroll-mt-36 p-6 sm:p-8 rounded-2xl bg-white border border-slate-200/90 shadow-sm"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-xl bg-blue-50 text-[#0745F2] border border-blue-100 flex items-center justify-center">
                      <BookOpen className="h-4 w-4" />
                    </div>
                    <h2 className="text-xl font-extrabold tracking-tight text-[#0D133D]">
                      Curriculum Syllabus
                    </h2>
                  </div>
                  <p className="mt-1.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    {sections.length} Sections · {totalLessons} Lessons ·{" "}
                    {formatDuration(currentCourse.totalDuration || 0)} Total Duration
                  </p>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={toggleAllSections}
                  className="self-start sm:self-auto text-xs font-bold border-slate-200 text-[#0D133D] hover:bg-blue-50 hover:text-[#0745F2] hover:border-blue-200 cursor-pointer"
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
                      className="border border-slate-200 rounded-xl overflow-hidden data-[state=open]:border-[#0745F2]/50 transition-colors"
                    >
                      <AccordionTrigger className="px-5 py-4 bg-slate-50/80 hover:bg-blue-50/50 transition-colors hover:no-underline">
                        <div className="flex items-center gap-4 text-left w-full pr-4">
                          <span className="w-8 h-8 rounded-lg bg-[#0D133D] text-[#FFB800] flex items-center justify-center text-xs font-extrabold shrink-0">
                            {String(sIdx + 1).padStart(2, "0")}
                          </span>
                          <div className="flex-1 min-w-0">
                            <h3 className="text-sm font-bold text-[#0D133D] truncate">
                              {section.title}
                            </h3>
                            <span className="text-xs font-medium text-slate-500">
                              {sectionLessons.length} Lessons ·{" "}
                              {formatDuration(sectionDuration)}
                            </span>
                          </div>
                        </div>
                      </AccordionTrigger>

                      <AccordionContent className="px-5 pt-2 pb-4 bg-white divide-y divide-slate-100">
                        {sectionLessons.map((lesson, lIdx) => {
                          const hasVideo = Boolean(lesson.videoUrl?.trim());
                          const isAccessible =
                            lesson.isFree || courseAccess?.hasAccess;
                          const isSelected =
                            hasVideo && previewVideoUrl && previewVideoUrl === lesson.videoUrl;

                          return (
                            <div
                              key={lesson._id || lIdx}
                              onClick={() => handleLessonClick(lesson)}
                              className={`flex items-center justify-between py-3 px-3 rounded-xl transition-all duration-200 ${
                                isAccessible
                                  ? isSelected
                                    ? "bg-[#0745F2] text-white shadow-sm"
                                    : "hover:bg-blue-50/70 cursor-pointer text-[#0D133D]"
                                  : "hover:bg-slate-50 cursor-not-allowed opacity-65 text-slate-500"
                              }`}
                            >
                              <div className="flex items-start gap-3 min-w-0 pr-4">
                                <div
                                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                                    isSelected
                                      ? "bg-white text-[#0745F2]"
                                      : !hasVideo
                                      ? "bg-amber-50 text-amber-600"
                                      : isAccessible
                                      ? "bg-blue-50 text-[#0745F2]"
                                      : "bg-slate-100 text-slate-400"
                                  }`}
                                >
                                  {!hasVideo ? (
                                    <FileText className="h-3.5 w-3.5" />
                                  ) : isAccessible ? (
                                    <PlayCircle className="h-4 w-4" />
                                  ) : (
                                    <Lock className="h-3.5 w-3.5" />
                                  )}
                                </div>

                                <div className="min-w-0">
                                  <div className="flex items-center gap-2 flex-wrap">
                                    {lesson.day && (
                                      <span
                                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold shrink-0 ${
                                          isSelected
                                            ? "bg-white/20 text-white"
                                            : "bg-blue-50 text-[#0745F2] border border-blue-200/70"
                                        }`}
                                      >
                                        {lesson.day}
                                      </span>
                                    )}
                                    <span
                                      className={`text-sm ${
                                        isSelected
                                          ? "font-bold text-white"
                                          : "font-semibold text-[#0D133D]"
                                      }`}
                                    >
                                      {lesson.title}
                                    </span>
                                  </div>
                                  {lesson.description && (
                                    <p
                                      className={`text-xs mt-1 line-clamp-2 ${
                                        isSelected ? "text-blue-100" : "text-slate-500"
                                      }`}
                                    >
                                      {lesson.description}
                                    </p>
                                  )}
                                </div>
                              </div>

                              <div className="flex items-center gap-3 shrink-0">
                                {!hasVideo && (
                                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-50 text-amber-700 border border-amber-200">
                                    Syllabus
                                  </span>
                                )}
                                {hasVideo && lesson.isFree && !courseAccess?.hasAccess && (
                                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
                                    Free Preview
                                  </span>
                                )}
                                {lesson.duration > 0 && (
                                  <span
                                    className={`text-xs font-medium ${
                                      isSelected ? "text-blue-100" : "text-slate-500"
                                    }`}
                                  >
                                    {formatDuration(lesson.duration)}
                                  </span>
                                )}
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
              className="scroll-mt-36 p-6 sm:p-8 rounded-2xl bg-white border border-slate-200/90 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
                <div className="h-9 w-9 rounded-xl bg-amber-50 text-[#F59E0B] border border-amber-100 flex items-center justify-center">
                  <Shield className="h-4 w-4" />
                </div>
                <h2 className="text-xl font-extrabold tracking-tight text-[#0D133D]">
                  Prerequisites & Requirements
                </h2>
              </div>

              {requirements.length > 0 ? (
                <ul className="space-y-3">
                  {requirements.map((req, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-[#0745F2] mt-2 shrink-0"></div>
                      <span className="text-sm text-slate-700 leading-relaxed font-medium">
                        {req}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-slate-600">
                  Basic computer literacy and a motivated mindset. No prior advanced domain experience required.
                </p>
              )}
            </section>

            {/* Instructor Profile Section */}
            {currentCourse.instructor && (
              <section
                id="instructor"
                className="scroll-mt-36 p-6 sm:p-8 rounded-2xl bg-white border border-slate-200/90 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
                  <div className="h-9 w-9 rounded-xl bg-blue-50 text-[#0745F2] border border-blue-100 flex items-center justify-center">
                    <Users className="h-4 w-4" />
                  </div>
                  <h2 className="text-xl font-extrabold tracking-tight text-[#0D133D]">
                    Lead Instructor
                  </h2>
                </div>

                <div className="flex flex-col sm:flex-row items-start gap-6">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#0D133D] to-[#0745F2] text-[#FFB800] flex items-center justify-center text-2xl font-extrabold shrink-0 shadow-md">
                    {currentCourse.instructor.name
                      ? currentCourse.instructor.name.charAt(0)
                      : "I"}
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-extrabold text-[#0D133D]">
                        {currentCourse.instructor.name || "Senior Faculty"}
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-blue-50 text-[#0745F2] border border-blue-200">
                        Verified
                      </span>
                    </div>

                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {currentCourse.instructor.title || "Distinguished Faculty"}
                    </p>

                    <p className="text-sm text-slate-600 leading-relaxed pt-1">
                      {currentCourse.instructor.bio ||
                        "Devoted to conceptual clarity, rigorous pedagogical structure, and empowering students to achieve mastery."}
                    </p>
                  </div>
                </div>
              </section>
            )}

            {/* Student Reviews Section */}
            <section
              id="reviews"
              className="scroll-mt-36 p-6 sm:p-8 rounded-2xl bg-white border border-slate-200/90 shadow-sm"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-xl bg-amber-50 text-[#F59E0B] border border-amber-100 flex items-center justify-center">
                    <Star className="h-4 w-4 fill-amber-400" />
                  </div>
                  <h2 className="text-xl font-extrabold tracking-tight text-[#0D133D]">
                    Student Reviews & Feedback
                  </h2>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center">
                    {renderStars(currentCourse?.rating?.average || 5.0)}
                  </div>
                  <span className="text-2xl font-extrabold text-[#0D133D]">
                    {(currentCourse?.rating?.average || 5.0).toFixed(1)}
                  </span>
                  <span className="text-xs text-slate-500 font-bold uppercase">
                    / 5.0 Rating
                  </span>
                </div>
              </div>

              {reviews.length > 0 ? (
                <div className="space-y-6 divide-y divide-slate-100">
                  {reviews.map((rev) => (
                    <div key={rev.id || rev._id} className="pt-6 first:pt-0">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#0745F2] to-[#0D133D] text-white flex items-center justify-center text-xs font-bold">
                            {rev.user?.name ? rev.user.name.charAt(0) : "S"}
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-[#0D133D]">
                              {rev.user?.name || "Verified Student"}
                            </h4>
                            <span className="text-[11px] text-slate-500">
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

                      <p className="text-sm text-slate-700 leading-relaxed">
                        {rev.comment}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10 bg-slate-50 rounded-2xl border border-slate-200/70">
                  <Star className="h-8 w-8 text-amber-400 mx-auto mb-2" />
                  <p className="text-sm font-bold text-[#0D133D]">
                    Be the First to Review
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Enroll now and share your academic feedback with the community.
                  </p>
                </div>
              )}
            </section>
          </div>

          {/* ===================================================================== */}
          {/* STICKY DESKTOP CHECKOUT & SPECIFICATION SIDEBAR (4 Cols) */}
          {/* ===================================================================== */}
          <div className="lg:col-span-4 space-y-6">
            <div className="sticky top-28 rounded-2xl bg-white border border-slate-200 shadow-xl overflow-hidden">
              {/* Header Pricing Box */}
              <div className="p-6 bg-gradient-to-br from-[#021982] to-[#0745F2] text-white">
                <div className="flex items-baseline justify-between">
                  <div className="flex items-baseline gap-2.5">
                    {currentCourse.isFree || currentCourse.price === 0 ? (
                      <span className="text-3xl font-extrabold tracking-tight text-white">
                        FREE
                      </span>
                    ) : (
                      <>
                        <span className="text-3xl font-extrabold tracking-tight text-white">
                          {currencySymbol}
                          {(currentCourse.discountPrice ?? currentCourse.price)?.toLocaleString()}
                        </span>
                        {hasDiscount && (
                          <span className="text-sm text-blue-200/80 line-through">
                            {currencySymbol}
                            {currentCourse.price?.toLocaleString()}
                          </span>
                        )}
                      </>
                    )}
                  </div>

                  {hasDiscount && (
                    <span className="px-2.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-[#FFB800] text-[#0D133D]">
                      Save {discountPercentage}%
                    </span>
                  )}
                </div>

                <p className="mt-2 text-xs font-medium text-blue-100/90">
                  Guaranteed full lifetime access & updates
                </p>
              </div>

              {/* Action Buttons & Features */}
              <div className="p-6 space-y-5">
                <Button
                  onClick={buttonProps.onClick}
                  disabled={buttonProps.disabled}
                  size="lg"
                  className="w-full bg-[#0745F2] hover:bg-[#0D133D] text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-600/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 text-sm uppercase tracking-wider cursor-pointer"
                >
                  {buttonProps.text}
                </Button>

                {/* Guarantee Banner */}
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200/70 text-xs text-slate-700">
                  <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0" />
                  <span>
                    <strong className="text-[#0D133D]">30-Day Money-Back Guarantee.</strong> No questions asked.
                  </span>
                </div>

                {/* Course Includes Checklist */}
                <div className="space-y-3 pt-3 border-t border-slate-100">
                  <h4 className="text-xs uppercase tracking-wider text-slate-500 font-bold">
                    This Course Includes
                  </h4>

                  <ul className="space-y-2.5 text-xs text-slate-700 font-medium">
                    <li className="flex items-center gap-2.5">
                      <Clock className="h-4 w-4 text-[#0745F2] shrink-0" />
                      <span>{formatDuration(currentCourse.totalDuration || 0)} On-Demand Video</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <FileText className="h-4 w-4 text-[#0745F2] shrink-0" />
                      <span>{totalLessons} Practical Modules & Resources</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Download className="h-4 w-4 text-[#0745F2] shrink-0" />
                      <span>Study Notes & Downloadable Files</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Smartphone className="h-4 w-4 text-[#0745F2] shrink-0" />
                      <span>Access on Mobile, Tablet & Desktop</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Zap className="h-4 w-4 text-[#F59E0B] shrink-0" />
                      <span>Direct Faculty Mentorship Channel</span>
                    </li>
                    {currentCourse.certificateEnabled && (
                      <li className="flex items-center gap-2.5">
                        <Award className="h-4 w-4 text-[#F59E0B] shrink-0" />
                        <span>Verifiable Digital Certificate</span>
                      </li>
                    )}
                  </ul>
                </div>

                {/* Quick Share Action */}
                <div className="pt-3 border-t border-slate-100">
                  <Button
                    variant="outline"
                    onClick={handleShare}
                    className="w-full text-xs font-bold uppercase tracking-wider border-slate-200 text-[#0D133D] hover:bg-blue-50 hover:text-[#0745F2] hover:border-blue-200 cursor-pointer"
                  >
                    <Share2 className="h-3.5 w-3.5 mr-2" />
                    Share with Classmates
                  </Button>
                </div>
              </div>
            </div>

            {/* Course Specifications Card */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
              <h4 className="text-xs uppercase tracking-wider text-slate-500 font-bold pb-2 border-b border-slate-100">
                Specifications
              </h4>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between items-center text-slate-600">
                  <span className="uppercase font-medium">Skill Level</span>
                  <span className="font-bold text-[#0D133D] capitalize">
                    {currentCourse.level || "All Levels"}
                  </span>
                </div>
                <div className="flex justify-between items-center text-slate-600">
                  <span className="uppercase font-medium">Language</span>
                  <span className="font-bold text-[#0D133D]">
                    {currentCourse.language || "English"}
                  </span>
                </div>
                <div className="flex justify-between items-center text-slate-600">
                  <span className="uppercase font-medium">Lectures</span>
                  <span className="font-bold text-[#0D133D]">{totalLessons}</span>
                </div>
                <div className="flex justify-between items-center text-slate-600">
                  <span className="uppercase font-medium">Enrolled Learners</span>
                  <span className="font-bold text-[#0D133D]">
                    {(currentCourse?.enrolledUsers?.length || 0).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center text-slate-600">
                  <span className="uppercase font-medium">Certificate</span>
                  <span className="font-bold text-[#0D133D]">
                    {currentCourse.certificateEnabled ? "Yes" : "No"}
                  </span>
                </div>
              </div>
            </div>

            {/* Tags Cloud */}
            {currentCourse.tags && currentCourse.tags.length > 0 && (
              <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
                <h4 className="text-xs uppercase tracking-wider text-slate-500 font-bold">
                  Course Tags
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {currentCourse.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-blue-50 text-[#0745F2] border border-blue-200/70"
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
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0D133D]/95 backdrop-blur-xl border-t border-white/15 px-4 py-3">
        <div className="flex items-center justify-between gap-4 max-w-md mx-auto">
          <div>
            <div className="text-[11px] uppercase font-semibold text-blue-200">Course Fee</div>
            <div className="text-xl font-extrabold text-white">
              {currentCourse.isFree || currentCourse.price === 0 ? (
                "FREE"
              ) : (
                <>
                  {currencySymbol}
                  {(currentCourse.discountPrice ?? currentCourse.price)?.toLocaleString()}
                </>
              )}
            </div>
          </div>

          <Button
            onClick={buttonProps.onClick}
            disabled={buttonProps.disabled}
            className="flex-1 bg-[#FFB800] text-[#0D133D] hover:bg-[#FFE066] font-extrabold text-xs uppercase tracking-wider py-3 rounded-xl cursor-pointer"
          >
            {buttonProps.text}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CourseById;
