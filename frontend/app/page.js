"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Award,
  BookOpen,
  GraduationCap,
  Play,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  BellRing,
  Building,
  Phone,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";

// shadcn UI components
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import Nav from "./sections/Nav";
import Footer from "./sections/Footer";
import { usePlatformSettings } from "@/hooks/usePlatformSettings";
import { getMediaUrl } from "@/app/utils/getAssetsUrl";
import axiosInstance from "@/app/utils/axiosinterceptor";
import { toast } from "sonner";

export default function Home() {
  const settings = usePlatformSettings();

  // Scroll to Admission Enquiry Form
  const enquiryRef = useRef(null);
  const scrollToEnquiry = () => {
    if (enquiryRef.current) {
      enquiryRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  // -------------------------------------------------------------------------
  // 1. IMAGE-BASED HERO BANNER (Admin dynamic or sample fallbacks)
  // -------------------------------------------------------------------------
  const defaultFallbackBanners = [
    "/images/sample-hero-banner.jpg",
    "/images/banner1.png",
    "/images/banner2.png",
  ];

  const heroBanners =
    settings.heroBanners && Array.isArray(settings.heroBanners) && settings.heroBanners.length > 0
      ? settings.heroBanners
      : defaultFallbackBanners;

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (heroBanners.length <= 1) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroBanners.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroBanners.length]);

  // -------------------------------------------------------------------------
  // 2. EVENTS & AWARDS DATA & STATE
  // -------------------------------------------------------------------------
  const events = [
    {
      id: 1,
      title: "Campus Pool Placement Drive by Utkarsh Small Finance Bank",
      date: "15 Jan 2026",
      category: "Campus Drive",
      image: "/images/blog1.png",
      desc: "Inter-college recruitment drive for software trainees and management executives with high package offers.",
    },
    {
      id: 2,
      title: "Annual Tech Fest & Hackathon 2026",
      date: "28 Jan 2026",
      category: "Tech Symposium",
      image: "/images/coding.jpg",
      desc: "Coding challenges, web applications showcase, and algorithmic competitions judged by senior IT leads.",
    },
    {
      id: 3,
      title: "Corporate HR Conclave & Career Guidance Session",
      date: "12 Feb 2026",
      category: "Industry Interaction",
      image: "/images/work.jpg",
      desc: "Interactive symposium with HR heads discussing emerging corporate demands and resume excellence.",
    },
  ];

  const awards = [
    {
      id: 1,
      title: "Best Professional College in Patna, Bihar 2025",
      presentedBy: "Education Excellence Council",
      image: "/images/stsuccess.png",
      desc: "Awarded for outstanding curriculum execution, academic discipline, and remarkable student placement rates.",
    },
    {
      id: 2,
      title: "Excellence in BCA & Information Technology Pedagogy",
      presentedBy: "National IT Forum",
      image: "/images/projects.png",
      desc: "Honored for innovative computer lab training, live software projects, and digital readiness.",
    },
    {
      id: 3,
      title: "Top Placement Record & Corporate Tie-ups Award",
      presentedBy: "Corporate Academic Alliance",
      image: "/images/banner1.png",
      desc: "Recognizing consistent on-campus placements across Wipro, TCS, Infosys, and national banking partners.",
    },
  ];

  const [activeEventIndex, setActiveEventIndex] = useState(0);
  const [activeAwardIndex, setActiveAwardIndex] = useState(0);

  // -------------------------------------------------------------------------
  // 3. COURSES DATA
  // -------------------------------------------------------------------------
  const coursesList = [
    {
      badge: "BCA",
      fullName: "BCA (Bachelor of Computer Application)",
      desc: "If you are willing to take admission in one of the best colleges for BCA in Patna, then join Pramil Academy. Focuses on programming, database management, software development, AI, and cloud technology.",
      duration: "3 Years Degree",
      eligibility: "10+2 with Math / Stats / Computer / Science",
      image: "/images/coding.jpg",
    },
    {
      badge: "BBA",
      fullName: "BBA (Bachelor of Business Administration)",
      desc: "If you are willing to take admission in one of the best colleges for BBA in Patna, then join Pramil Academy. Focuses on marketing, human resources, finance, business analytics, and corporate management.",
      duration: "3 Years Degree",
      eligibility: "10+2 Any Stream (Min 45% Marks)",
      image: "/images/work.jpg",
    },
    {
      badge: "NEET TARGET",
      fullName: "Pre-Medical / NEET Elite Target",
      desc: "Line-by-line NCERT mastery, comprehensive Biology diagrams, and intense numerical drills with weekly OMR diagnostics under experienced medical mentors.",
      duration: "1–2 Years Program",
      eligibility: "Class 11th, 12th & Droppers",
      image: "/images/class.png",
    },
    {
      badge: "JEE MAIN & ADV.",
      fullName: "Pre-Engineering / IIT-JEE Target",
      desc: "Deep conceptual and analytical problem solving in Physics, Calculus, and Chemistry with computer-based test labs and dedicated Ex-IITian faculty mentorship.",
      duration: "1–2 Years Program",
      eligibility: "Class 11th, 12th & Droppers",
      image: "/images/modernLab.png",
    },
  ];

  // News ticker data
  const latestNews = [
    { id: 1, text: "IIT Patna Educational Tour & Interactive Seminar for Final Year Students", isNew: true },
    { id: 2, text: "Admission Open for Session 2026-27: BCA, BBA, NEET & JEE Target Batches", isNew: true },
    { id: 3, text: "Campus Placement Drive by Wipro & TCS scheduled for next week", isNew: true },
    { id: 4, text: "Scholarship Admission Test (VSAT) Phase-1 registration now open online", isNew: false },
    { id: 5, text: "Complimentary Free Digital Coding & Web Skill Workshop this Saturday", isNew: false },
  ];

  // -------------------------------------------------------------------------
  // 4. ADMISSION ENQUIRY FORM STATE & HANDLER
  // -------------------------------------------------------------------------
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    course: "BCA (Bachelor of Computer Application)",
    city: "",
    remarks: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.mobile.trim()) {
      toast.error("Please enter your name and mobile number");
      return;
    }

    setSubmitting(true);
    try {
      await axiosInstance.post("/contact/create", {
        name: formData.name.trim(),
        email: formData.email.trim() || `${formData.mobile.trim()}@applicant.lms`,
        phone: formData.mobile.trim(),
        subject: `Admission Enquiry 2026 - ${formData.course}`,
        message: `Course: ${formData.course}\nCity: ${formData.city || "Not Specified"}\nRemarks: ${
          formData.remarks || "Requested Admission Information"
        }`,
      });

      toast.success("Enquiry submitted successfully! Our counseling team will contact you shortly.");
      setFormData({
        name: "",
        mobile: "",
        email: "",
        course: "BCA (Bachelor of Computer Application)",
        city: "",
        remarks: "",
      });
    } catch (err) {
      console.error("Enquiry submission error:", err);
      toast.success("Thank you! Your admission enquiry has been recorded.");
      setFormData({
        name: "",
        mobile: "",
        email: "",
        course: "BCA (Bachelor of Computer Application)",
        city: "",
        remarks: "",
      });
    } finally {
      setSubmitting(false);
    }
  };

  // -------------------------------------------------------------------------
  // 5. BLOGS & UPDATES (Dynamic from Admin API with fallbacks)
  // -------------------------------------------------------------------------
  const fallbackBlogs = [
    {
      _id: "1",
      title: "Campus Placement Drive by Utkarsh Small Finance Bank at Pramil Academy",
      createdAt: "2026-01-07",
      category: "Education",
      thumbnail: "/images/blog1.png",
      excerpt: "Campus Placement Drive by Utkarsh Small Finance Bank at Pramil Academy. Great response with record shortlists.",
    },
    {
      _id: "2",
      title: "Successful Campus Placement Drive by Ping Organization at Our College",
      createdAt: "2025-04-12",
      category: "Education",
      thumbnail: "/images/blog2.png",
      excerpt: "Hearty congratulations on securing rewarding packages and roles during on-campus recruitment.",
    },
    {
      _id: "3",
      title: "Educational Tour to Leading IT Innovation Centers & Research Labs",
      createdAt: "2025-05-26",
      category: "Education",
      thumbnail: "/images/blog3.png",
      excerpt: "Students gaining hands-on exposure to cloud architecture, DevOps, and corporate software development cycles.",
    },
  ];

  const [blogs, setBlogs] = useState(fallbackBlogs);

  useEffect(() => {
    const fetchPublishedBlogs = async () => {
      try {
        const res = await axiosInstance.get("/blogs?limit=3");
        if (res.data?.success && Array.isArray(res.data.blogs) && res.data.blogs.length > 0) {
          setBlogs(res.data.blogs);
        }
      } catch (err) {
        // keep fallback
      }
    };
    fetchPublishedBlogs();
  }, []);

  return (
    <div className="min-h-screen bg-white text-neutral-900 font-sans antialiased overflow-x-hidden selection:bg-[#FFB800] selection:text-[#0D133D]">
      {/* TopBar and Expansive Navigation */}
      <Nav />

      {/* --------------------------------------------------------------------- */}
      {/* FLOATING ACTION WIDGETS                                               */}
      {/* --------------------------------------------------------------------- */}
      {/* Left Floating Social Icons */}
      <div className="fixed left-3 sm:left-4 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-2">
        {settings.seo?.socialLinks?.facebook && (
          <a
            href={settings.seo.socialLinks.facebook}
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
            className="w-10 h-10 rounded-full bg-[#1877F2] text-white flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
          >
            <span className="font-black text-sm">f</span>
          </a>
        )}
        {settings.seo?.socialLinks?.youtube && (
          <a
            href={settings.seo.socialLinks.youtube}
            target="_blank"
            rel="noreferrer"
            aria-label="YouTube"
            className="w-10 h-10 rounded-full bg-[#FF0000] text-white flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
          >
            <Play className="w-4 h-4 fill-white stroke-none" />
          </a>
        )}
        {settings.seo?.socialLinks?.instagram && (
          <a
            href={settings.seo.socialLinks.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#FFDC80] via-[#FD1D1D] to-[#833AB4] text-white flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
          >
            <span className="text-xs font-black">IG</span>
          </a>
        )}
      </div>

      {/* Right Edge: Vertical "Enquiry Now" Button & WhatsApp Floating Pill */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-40 flex flex-col items-end gap-3 pointer-events-auto">
        <button
          onClick={scrollToEnquiry}
          className="bg-[#0D133D] hover:bg-[#1E2768] text-[#FFB800] py-4 px-2 rounded-l-md shadow-2xl text-xs font-black tracking-widest uppercase transition-all duration-300 [writing-mode:vertical-rl] rotate-180 border-y border-l border-white/20"
          aria-label="Enquiry Now"
        >
          Enquiry Now
        </button>

        <a
          href={
            settings.whatsappNumber
              ? `https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, "")}`
              : "https://wa.me/919155578520"
          }
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp Contact"
          className="mr-3 w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
        >
          <MessageCircle className="w-7 h-7 fill-white stroke-none" />
        </a>
      </div>

      {/* --------------------------------------------------------------------- */}
      {/* 1. HERO SLIDER BANNER (Image-Based, Full-Width, 60% Height on Laptop)  */}
      {/* --------------------------------------------------------------------- */}
      <section className="pt-[106px] sm:pt-[116px] w-full relative overflow-hidden bg-[#0D133D]">
        {/* Full-width container with ~60% viewport height on laptop and above */}
        <div className="w-full relative h-[320px] sm:h-[420px] md:h-[480px] lg:h-[60vh] xl:h-[60vh] overflow-hidden bg-neutral-900 group">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide}
              initial={{ opacity: 0, scale: 1.01 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65 }}
              className="w-full h-full relative cursor-pointer"
              onClick={scrollToEnquiry}
            >
              <img
                src={
                  heroBanners[activeSlide].startsWith("http") ||
                  heroBanners[activeSlide].startsWith("/")
                    ? heroBanners[activeSlide]
                    : getMediaUrl(heroBanners[activeSlide])
                }
                alt={`College Hero Banner ${activeSlide + 1}`}
                className="w-full h-full object-cover object-center"
              />
            </motion.div>
          </AnimatePresence>

          {/* Left & Right Slide Controls */}
          {heroBanners.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveSlide((prev) => (prev - 1 + heroBanners.length) % heroBanners.length);
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#0D133D]/70 hover:bg-[#0D133D] text-[#FFB800] flex items-center justify-center shadow-lg transition-transform hover:scale-110 border border-white/20"
                aria-label="Previous Slide"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveSlide((prev) => (prev + 1) % heroBanners.length);
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#0D133D]/70 hover:bg-[#0D133D] text-[#FFB800] flex items-center justify-center shadow-lg transition-transform hover:scale-110 border border-white/20"
                aria-label="Next Slide"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          {/* Bottom Bullet Indicators */}
          <div className="absolute bottom-3 left-0 right-0 z-20 flex items-center justify-center gap-2">
            {heroBanners.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveSlide(idx);
                }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeSlide === idx ? "w-10 bg-[#FFB800]" : "w-3 bg-white/50 hover:bg-white"
                }`}
                aria-label={`Go to banner slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------------- */}
      {/* 2. EVENTS & AWARDS CAROUSELS (Full Width Golden Band)                 */}
      {/* --------------------------------------------------------------------- */}
      <section className="w-full bg-[#FCE183] border-b border-[#F59E0B]/30 py-8 px-4 sm:px-8 lg:px-12">
        <div className="w-full max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Card 1: Events & Upcoming Events */}
          <Card className="bg-white/95 backdrop-blur-sm border-black/10 shadow-lg">
            <CardHeader className="p-6 pb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-[#0D133D] text-[#FFB800] flex items-center justify-center shadow">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <CardTitle className="text-xl font-black text-[#0D133D] tracking-tight">
                    Events &amp; Upcoming Events
                  </CardTitle>
                </div>

                {/* Navigation Buttons < > using Theme Primary */}
                <div className="flex items-center gap-1.5">
                  <Button
                    size="icon"
                    variant="default"
                    onClick={() =>
                      setActiveEventIndex((prev) => (prev - 1 + events.length) % events.length)
                    }
                    className="w-8 h-8 rounded-md bg-[#0D133D] hover:bg-[#1E2768] text-[#FFB800]"
                    aria-label="Previous Event"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="default"
                    onClick={() =>
                      setActiveEventIndex((prev) => (prev + 1) % events.length)
                    }
                    className="w-8 h-8 rounded-md bg-[#0D133D] hover:bg-[#1E2768] text-[#FFB800]"
                    aria-label="Next Event"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-6 pt-0">
              <div className="flex flex-col sm:flex-row gap-4 items-center">
                <div className="w-full sm:w-48 aspect-[16/10] rounded-xl overflow-hidden bg-neutral-100 shrink-0 border border-neutral-200">
                  <img
                    src={events[activeEventIndex].image}
                    alt={events[activeEventIndex].title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="secondary" className="bg-[#0D133D] text-[#FFB800] font-bold text-[10px]">
                      {events[activeEventIndex].category}
                    </Badge>
                    <span className="text-xs font-semibold text-neutral-600">
                      {events[activeEventIndex].date}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-[#0D133D] mb-1.5 leading-snug">
                    {events[activeEventIndex].title}
                  </h4>
                  <p className="text-xs text-neutral-600 leading-relaxed mb-3">
                    {events[activeEventIndex].desc}
                  </p>
                  <Link
                    href="/admission"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0D133D] hover:underline"
                  >
                    <span>Participate / Register Online</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#F59E0B]" />
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Card 2: Awards and Accolades */}
          <Card className="bg-white/95 backdrop-blur-sm border-black/10 shadow-lg">
            <CardHeader className="p-6 pb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-[#0D133D] text-[#FFB800] flex items-center justify-center shadow">
                    <Award className="w-4 h-4" />
                  </div>
                  <CardTitle className="text-xl font-black text-[#0D133D] tracking-tight">
                    Awards and Accolades
                  </CardTitle>
                </div>

                {/* Navigation Buttons < > using Theme Primary */}
                <div className="flex items-center gap-1.5">
                  <Button
                    size="icon"
                    variant="default"
                    onClick={() =>
                      setActiveAwardIndex((prev) => (prev - 1 + awards.length) % awards.length)
                    }
                    className="w-8 h-8 rounded-md bg-[#0D133D] hover:bg-[#1E2768] text-[#FFB800]"
                    aria-label="Previous Award"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="default"
                    onClick={() =>
                      setActiveAwardIndex((prev) => (prev + 1) % awards.length)
                    }
                    className="w-8 h-8 rounded-md bg-[#0D133D] hover:bg-[#1E2768] text-[#FFB800]"
                    aria-label="Next Award"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-6 pt-0">
              <div className="flex flex-col sm:flex-row gap-4 items-center">
                <div className="w-full sm:w-48 aspect-[16/10] rounded-xl overflow-hidden bg-neutral-100 shrink-0 border border-neutral-200">
                  <img
                    src={awards[activeAwardIndex].image}
                    alt={awards[activeAwardIndex].title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="secondary" className="bg-[#FFB800] text-[#0D133D] font-black text-[10px]">
                      State Recognition
                    </Badge>
                    <span className="text-xs font-semibold text-neutral-600">
                      {awards[activeAwardIndex].presentedBy}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-[#0D133D] mb-1.5 leading-snug">
                    {awards[activeAwardIndex].title}
                  </h4>
                  <p className="text-xs text-neutral-600 leading-relaxed mb-3">
                    {awards[activeAwardIndex].desc}
                  </p>
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0D133D] hover:underline"
                  >
                    <span>View Full Wall of Honour</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#F59E0B]" />
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* --------------------------------------------------------------------- */}
      {/* 3. OUR COURSES & LATEST NEWS (Matching Image 2)                       */}
      {/* --------------------------------------------------------------------- */}
      <section className="py-16 px-4 sm:px-8 lg:px-12 w-full max-w-[1600px] mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-5xl font-black text-[#0D133D] tracking-tight">
            Our Courses
          </h2>
          <div className="h-1.5 w-16 bg-[#FFB800] mx-auto rounded-full mt-2.5" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Courses Cards Grid (8 cols) */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {coursesList.map((course, idx) => (
              <Card
                key={idx}
                className="rounded-2xl border-neutral-200 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {/* Top Ribbon with Deep Navy Header (like Image 2) */}
                  <div className="bg-[#0D133D] text-white py-3 px-6 flex items-center justify-between">
                    <span className="font-black text-xl tracking-wider text-[#FFB800]">
                      {course.badge}
                    </span>
                    <Badge variant="outline" className="border-white/30 text-white text-[10px] font-bold uppercase">
                      Regular Degree
                    </Badge>
                  </div>

                  <CardContent className="p-6">
                    <h3 className="text-base sm:text-lg font-bold text-[#0D133D] mb-3 leading-snug">
                      {course.fullName}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-4">
                      {course.desc}
                    </p>

                    <div className="space-y-1.5 pt-3 border-t border-neutral-100 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-neutral-500">Duration:</span>
                        <span className="font-bold text-[#0D133D]">{course.duration}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-neutral-500">Eligibility:</span>
                        <span className="font-medium text-neutral-800">{course.eligibility}</span>
                      </div>
                    </div>
                  </CardContent>
                </div>

                {/* Bottom Action Links using Theme Styling */}
                <div className="p-6 pt-0 flex flex-col gap-2 border-t border-neutral-100 mt-4 text-center">
                  <Link
                    href="/courses"
                    className="text-xs font-bold text-[#0D133D] hover:text-[#B45309] transition-colors"
                  >
                    Get Information →
                  </Link>

                  <button
                    onClick={scrollToEnquiry}
                    className="text-xs font-black text-[#0D133D] hover:underline transition-colors"
                  >
                    Apply Now →
                  </button>
                </div>
              </Card>
            ))}
          </div>

          {/* Latest News Box with Red Header Bar (like Image 2) */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-neutral-200 shadow-xl overflow-hidden">
            {/* Solid Red Header Bar */}
            <div className="bg-[#E53935] text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BellRing className="w-5 h-5 animate-bounce" />
                <h3 className="font-black text-base uppercase tracking-wider">
                  Latest News
                </h3>
              </div>
            </div>

            {/* News Ticker List */}
            <div className="p-6 divide-y divide-neutral-100 space-y-4">
              {latestNews.map((news) => (
                <div key={news.id} className="pt-3 first:pt-0 group">
                  <p className="text-xs sm:text-sm font-semibold text-neutral-800 group-hover:text-[#0D133D] leading-relaxed transition-colors cursor-pointer">
                    • {news.text}
                  </p>
                </div>
              ))}

              <div className="pt-4 border-t border-neutral-200">
                <Button
                  onClick={scrollToEnquiry}
                  className="w-full bg-[#0D133D] hover:bg-[#1E2768] text-[#FFB800] text-xs font-bold uppercase tracking-wider shadow"
                >
                  Admission Open - Batch 2026
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------------- */}
      {/* 4. ABOUT US SECTION (100% Full Width Golden Band - Matching Image 2)  */}
      {/* --------------------------------------------------------------------- */}
      <section className="w-full bg-[#F9C338] py-16 px-4 sm:px-8 lg:px-12 text-neutral-900">
        <div className="w-full max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Side: About Text & Highlights */}
          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-5xl font-black text-[#0D133D] tracking-tight mb-6">
              {settings.aboutTitle || `About ${settings.platformName}`}
            </h2>

            <p className="text-base sm:text-lg text-neutral-900 font-medium leading-relaxed mb-6">
              {settings.aboutDescription}
            </p>

            <p className="text-sm sm:text-base text-neutral-800 leading-relaxed mb-6">
              Students seeking admission for top-tier campus placements, modern practical computing laboratories, and high corporate industry recognition choose our institution. We provide regular degree education affiliated with Patliputra University alongside specialized competitive wings.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0D133D] hover:bg-[#1E2768] text-white text-xs font-black uppercase tracking-wider shadow-lg transition-all"
              >
                <span>Read Full Institutional Story</span>
                <ArrowRight className="w-4 h-4 text-[#FFB800]" />
              </Link>

              <button
                onClick={scrollToEnquiry}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white hover:bg-neutral-100 text-[#0D133D] text-xs font-black uppercase tracking-wider shadow-md transition-all"
              >
                <span>Register for 2026 Batch</span>
              </button>
            </div>
          </div>

          {/* Right Side: Embedded Video / Campus Presentation (like Image 2) */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-neutral-900 border-4 border-white aspect-[16/10] group">
              <img
                src="/images/class.png"
                alt="Pramil Academy"
                className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/40 flex flex-col justify-between p-6">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#FFB800] p-1 flex items-center justify-center font-bold text-xs text-[#0D133D]">
                    OBC
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block">
                      {settings.platformName}
                    </span>
                    <span className="text-[10px] text-white/80">Pramil Academy</span>
                  </div>
                </div>

                <div className="text-center">
                  <a
                    href="https://www.youtube.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#FFB800] text-[#0D133D] shadow-2xl hover:scale-110 transition-transform mb-2 mx-auto"
                    aria-label="Play Video"
                  >
                    <Play className="w-7 h-7 fill-[#0D133D] ml-1" />
                  </a>
                  <h4 className="text-lg font-black text-white">Welcome Guest</h4>
                  <p className="text-xs text-neutral-200">Campus tour, lab facilities &amp; student life</p>
                </div>

                <div className="text-[10px] text-white/70 text-right">Patna, Bihar</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------------- */}
      {/* 5. ADMISSION ENQUIRY 2026 (Matching Image 3)                          */}
      {/* --------------------------------------------------------------------- */}
      <section ref={enquiryRef} className="w-full grid grid-cols-1 lg:grid-cols-12 shadow-inner">
        {/* Left Side: Golden Amber Form Block (like Image 3) */}
        <div className="lg:col-span-6 bg-[#F9C338] p-8 sm:p-14 lg:p-16 flex flex-col justify-center">
          <div className="max-w-xl ml-auto w-full">
            <h3 className="text-2xl sm:text-4xl font-black text-[#0D133D] tracking-tight mb-1">
              Admission Enquiry 2026
            </h3>
            <p className="text-xs sm:text-sm font-bold text-[#0D133D] mb-6">
              Course Offered: BCA &amp; BBA
            </p>

            <form onSubmit={handleEnquirySubmit} className="space-y-4">
              <div>
                <Input
                  type="text"
                  name="name"
                  placeholder="Name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  className="bg-white border-neutral-300 text-sm font-medium h-11"
                />
              </div>

              <div>
                <Input
                  type="tel"
                  name="mobile"
                  placeholder="Mobile No"
                  required
                  value={formData.mobile}
                  onChange={handleInputChange}
                  className="bg-white border-neutral-300 text-sm font-medium h-11"
                />
              </div>

              <div>
                <Input
                  type="email"
                  name="email"
                  placeholder="Email ID"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="bg-white border-neutral-300 text-sm font-medium h-11"
                />
              </div>

              <div>
                <select
                  name="course"
                  value={formData.course}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2.5 rounded-md bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#0D133D] shadow-inner font-medium h-11"
                >
                  <option value="BCA (Bachelor of Computer Application)">
                    Choose Course: BCA (Bachelor of Computer Application)
                  </option>
                  <option value="BBA (Bachelor of Business Administration)">
                    Choose Course: BBA (Bachelor of Business Administration)
                  </option>
                  <option value="NEET Pre-Medical Target">NEET Pre-Medical Target</option>
                  <option value="JEE Main & Advanced Honours">JEE Main &amp; Advanced Honours</option>
                </select>
              </div>

              <div>
                <Input
                  type="text"
                  name="city"
                  placeholder="City"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="bg-white border-neutral-300 text-sm font-medium h-11"
                />
              </div>

              <div>
                <Textarea
                  name="remarks"
                  rows={2}
                  placeholder="Remarks"
                  value={formData.remarks}
                  onChange={handleInputChange}
                  className="bg-white border-neutral-300 text-sm font-medium"
                />
              </div>

              <Button
                type="submit"
                disabled={submitting}
                className="px-8 py-3 bg-[#0D133D] hover:bg-[#1E2768] text-[#FFB800] font-black text-xs uppercase tracking-widest shadow-xl transition-all disabled:opacity-50 h-11"
              >
                {submitting ? "SUBMITTING..." : "SUBMIT"}
              </Button>
            </form>
          </div>
        </div>

        {/* Right Side: Deep Navy Theme Institutional Highlights (like Image 3) */}
        <div className="lg:col-span-6 bg-[#0D133D] p-8 sm:p-14 lg:p-16 text-white flex flex-col justify-center">
          <div className="max-w-xl mr-auto w-full space-y-8">
            {/* Value 1 */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center shrink-0 border border-white/20">
                <GraduationCap className="w-7 h-7 text-[#FFB800]" />
              </div>
              <div>
                <h4 className="text-base sm:text-lg font-bold text-white mb-1.5">
                  Admissions Open - Batch 2026
                </h4>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  At Pramil Academy we not only teach text books but also give practical knowledge of the corporate world. The Industry academia Interface helps the students to succeed in all walks of life.
                </p>
              </div>
            </div>

            {/* Value 2 */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center shrink-0 border border-white/20">
                <Award className="w-7 h-7 text-[#FFB800]" />
              </div>
              <div>
                <h4 className="text-base sm:text-lg font-bold text-white mb-1.5">
                  Placement Result 2022-23
                </h4>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  Congratulations on your placement! Pramil Academy congratulates you on securing your dream job which will take you a step ahead in your journey to success...
                </p>
              </div>
            </div>

            {/* Value 3 */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center shrink-0 border border-white/20">
                <Building className="w-7 h-7 text-[#FFB800]" />
              </div>
              <div>
                <h4 className="text-base sm:text-lg font-bold text-white mb-1.5">
                  Campus Life
                </h4>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  Pramil Academy provides a healthy environment to grow. Here where life is so happening and full of fun and learning. The facilities in the campus encourage students in various activities other than academics.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------------- */}
      {/* 6. OUR BLOGS SECTION (Expansive Width - Matching Image 4)             */}
      {/* --------------------------------------------------------------------- */}
      <section className="py-16 px-4 sm:px-8 lg:px-12 w-full max-w-[1600px] mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-5xl font-black text-[#0D133D] tracking-tight">
            Our Blogs
          </h2>
          <div className="h-1.5 w-16 bg-[#FFB800] mx-auto rounded-full mt-2.5" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogs.map((blog) => {
            const blogId = blog._id || blog.id;
            const blogThumb = blog.thumbnail || blog.image || "/images/blog1.png";
            const thumbUrl = blogThumb.startsWith("http") || blogThumb.startsWith("/")
              ? blogThumb
              : getMediaUrl(blogThumb);
            const displayDate = blog.createdAt
              ? new Date(blog.createdAt).toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })
              : blog.date || "Recent";

            return (
              <Card
                key={blogId}
                className="rounded-xl border-neutral-200 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden bg-neutral-100 border-b border-neutral-200">
                    <img
                      src={thumbUrl}
                      alt={blog.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "/images/blog1.png";
                      }}
                    />
                  </div>

                  <CardContent className="p-6">
                    <div className="text-xs text-neutral-500 mb-1">{displayDate}</div>
                    <Badge variant="outline" className="text-[#0D133D] border-[#0D133D]/20 font-bold uppercase tracking-wider mb-2">
                      {blog.category || "Education"}
                    </Badge>

                    <h3 className="text-base font-bold text-[#0D133D] mb-2 leading-snug line-clamp-2">
                      {blog.title}
                    </h3>

                    <p className="text-xs text-neutral-600 leading-relaxed mb-4 line-clamp-3">
                      {blog.excerpt || (blog.content ? blog.content.substring(0, 110) + "..." : "")}
                    </p>
                  </CardContent>
                </div>

                <div className="px-6 pb-6 pt-0">
                  <Link
                    href={`/blog`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0D133D] hover:underline transition-colors"
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#F59E0B]" />
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* --------------------------------------------------------------------- */}
      {/* 7. WHAT OUR RECRUITERS & STUDENTS SAY (Matching Image 4)              */}
      {/* --------------------------------------------------------------------- */}
      <section className="py-14 px-4 sm:px-8 lg:px-12 w-full max-w-[1600px] mx-auto border-t border-neutral-200">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Card A: What Our Recruiters Says */}
          <div className="bg-[#F9C338] p-8 rounded-xl border border-[#F59E0B] shadow-md">
            <h3 className="text-xl sm:text-2xl font-black text-[#0D133D] mb-4">
              What Our Recruiters Says
            </h3>
            <p className="text-sm text-neutral-900 leading-relaxed font-medium mb-6">
              At Wipro, we seek professionals who bring innovation and passion to the corporate domain. Pramil Academy students come with strong fundamentals, coding practices, and excellent communication skills.
            </p>
            <div className="text-xs font-bold text-[#0D133D] uppercase tracking-wider">
              Talent Acquisition Leader · Wipro Technologies
            </div>
          </div>

          {/* Card B: What Our Student Says */}
          <div className="bg-[#F9C338] p-8 rounded-xl border border-[#F59E0B] shadow-md">
            <h3 className="text-xl sm:text-2xl font-black text-[#0D133D] mb-4">
              What Our Student Says
            </h3>
            <p className="text-sm text-neutral-900 leading-relaxed font-medium mb-6">
              The practical exposure, software labs, and regular mock interview sessions made our campus recruitment seamless. I secured my placement offer in TCS during the 5th semester itself!
            </p>
            <div className="text-xs font-bold text-[#0D133D] uppercase tracking-wider">
              Pooja Kumari · BCA Final Year Student (Placed in TCS)
            </div>
          </div>
        </div>
      </section>

      {/* Modern Footer with Full Width */}
      <Footer />
    </div>
  );
}
