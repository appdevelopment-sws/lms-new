"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Plus,
  Minus,
  Laptop,
  Users,
  HelpCircle,
  Brain,
  BarChart3,
  Building,
  MapPin,
  Phone,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { brandName } from "./contants";
import Nav from "./sections/Nav";
import Footer from "./sections/Footer";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
};

export default function Home() {
  const heroSlides = [
    {
      src: "/images/class.png",
      caption: "01 — Interactive Audio-Visual Classrooms",
    },
    {
      src: "/images/modernLab.png",
      caption: "02 — Applied Science & CBT Laboratories",
    },
    {
      src: "/images/smartLearning.png",
      caption: "03 — Personalized Doubt & Mentorship Clinics",
    },
  ];

  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedWing, setSelectedWing] = useState("all");
  const [selectedCampusState, setSelectedCampusState] = useState("bihar");
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const programWings = [
    { id: "all", label: "All Pathways" },
    { id: "foundation", label: "Foundation (6th–8th)" },
    { id: "secondary", label: "Boards (9th–10th)" },
    { id: "medical", label: "NEET" },
    { id: "engineering", label: "JEE" },
    { id: "digital", label: "Digital LMS" },
  ];

  const courses = [
    {
      id: 1,
      wing: "medical",
      code: "PRE-MEDICAL · 11TH, 12TH & DROPPERS",
      title: "NEET Elite Target",
      description:
        "Line-by-line NCERT mastery, deep conceptual Biology, and high-frequency numerical drills with weekly OMR simulation.",
      duration: "1–2 Years",
      batch: "Max 28 Students",
      image: "/images/class.png",
    },
    {
      id: 2,
      wing: "engineering",
      code: "PRE-ENGINEERING · 11TH, 12TH & DROPPERS",
      title: "JEE Main & Advanced",
      description:
        "Analytical problem solving in Physics, Calculus, and Chemistry guided by senior Ex-IITian faculty mentors.",
      duration: "1–2 Years",
      batch: "CBT Labs Included",
      image: "/images/dev.jpg",
    },
    {
      id: 3,
      wing: "secondary",
      code: "SECONDARY · CLASSES 9TH & 10TH",
      title: "Board & Olympiad Honours",
      description:
        "Structured CBSE & State Board excellence paired with early preparation for NSEJS, PRMO, and national Olympiads.",
      duration: "Academic Year",
      batch: "Subjective Mastery",
      image: "/images/smartLearning.png",
    },
    {
      id: 4,
      wing: "foundation",
      code: "JUNIOR WING · CLASSES 6TH – 8TH",
      title: "Junior Science & Logic",
      description:
        "Cultivating curiosity, mental mathematics, and visual scientific reasoning during the formative academic years.",
      duration: "1 Year Foundation",
      batch: "Max 25 Students",
      image: "/images/banner2.png",
    },
    {
      id: 5,
      wing: "digital",
      code: "VALUE-ADDED · ALL STUDENTS",
      title: "Digital Tech & Coding",
      description:
        "Complimentary access to 100+ digital modules covering Python, Web Engineering, and modern computational thinking.",
      duration: "Self-Paced + Labs",
      batch: "Included Free",
      image: "/images/coding.jpg",
    },
    {
      id: 6,
      wing: "secondary",
      code: "ACCELERATED · CLASS 10TH",
      title: "Board Sprint Intensive",
      description:
        "Targeted 4-month revision architecture featuring 10-year paper diagnostics and examiner-style answer evaluations.",
      duration: "4 Months",
      batch: "Daily Mocks",
      image: "/images/modernLab.png",
    },
  ];

  const filteredCourses =
    selectedWing === "all"
      ? courses
      : courses.filter((c) => c.wing === selectedWing);

  const ecosystem = [
    {
      icon: Laptop,
      title: "4K Audio-Visual Classrooms",
      desc: "Interactive digital boards and 3D concept visualizations paired with recorded lecture archives for effortless revision.",
      span: "lg:col-span-2",
    },
    {
      icon: HelpCircle,
      title: "3-Tier Doubt Architecture",
      desc: "In-lecture resolution, daily evening faculty clinics, and 24/7 digital LMS doubt desks.",
      span: "lg:col-span-1",
    },
    {
      icon: Brain,
      title: "Career Kundali Profiling",
      desc: "Scientific psychometric assessment mapping each student’s cognitive strengths and aptitude.",
      span: "lg:col-span-1",
    },
    {
      icon: BarChart3,
      title: "Diagnostic OMR & CBT Engine",
      desc: "Weekly timed evaluations with granular accuracy heatmaps and automated parent scorecards.",
      span: "lg:col-span-1",
    },
    {
      icon: Users,
      title: "1:15 Mentorship Ratio",
      desc: "Intentionally capped batch sizes ensuring every learner is personally known and guided.",
      span: "lg:col-span-1",
    },
    {
      icon: Building,
      title: "Residential Hostels & Safe Transit",
      desc: "Air-conditioned hostels with 24/7 silent study libraries alongside GPS-tracked city transport fleets.",
      span: "lg:col-span-2",
    },
  ];

  const methodology = [
    {
      num: "01",
      title: "Concept Inception",
      detail: "Visual analogies & live demonstrations replace rote memorization.",
    },
    {
      num: "02",
      title: "Graded Practice",
      detail: "Daily Practice Papers scaling from foundational to Olympiad rigor.",
    },
    {
      num: "03",
      title: "Diagnostic Testing",
      detail: "Weekly CBT & OMR simulations exposing weak topics early.",
    },
    {
      num: "04",
      title: "Remedial Clinics",
      detail: "One-on-one faculty interventions closing every conceptual gap.",
    },
  ];

  const achievers = [
    {
      name: "Aryan Raj",
      rank: "AIR 241 — NEET UG",
      detail: "705 / 720 · AIIMS New Delhi",
      image:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80",
    },
    {
      name: "Sneha Prakash",
      rank: "AIR 382 — JEE Advanced",
      detail: "99.86%ile · IIT Bombay",
      image:
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=500&q=80",
    },
    {
      name: "Rohan Kulkarni",
      rank: "99.2% — CBSE 12th",
      detail: "100/100 Mathematics · Merit Scholar",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80",
    },
    {
      name: "Ananya Mishra",
      rank: "AIR 589 — NEET UG",
      detail: "695 / 720 · MAMC New Delhi",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80",
    },
  ];

  const campuses = {
    bihar: [
      {
        name: "Patna — Boring Road",
        address: "Boring Road Crossing, Near Kidwaipuri, Patna 800001",
        phone: "+91 98765 11111",
        meta: "Smart AV · Library · Hostel",
      },
      {
        name: "Gaya — City Center",
        address: "Station Road, Near Gandhi Maidan, Gaya 823001",
        phone: "+91 98765 22222",
        meta: "NEET/JEE Wing · Transport",
      },
      {
        name: "Muzaffarpur — Main Hub",
        address: "Main Market Complex, Muzaffarpur 842001",
        phone: "+91 98765 33333",
        meta: "CBT Labs · Doubt Clinics",
      },
      {
        name: "Bhagalpur — Tilka Manjhi",
        address: "Tilka Manjhi Chowk, Bhagalpur 812001",
        phone: "+91 98765 44444",
        meta: "Olympiad · Digital Hub",
      },
    ],
    delhi: [
      {
        name: "Laxmi Nagar — East Delhi",
        address: "Opp. Metro Pillar 45, Vikas Marg, Delhi 110092",
        phone: "+91 91234 11111",
        meta: "Metro Linked · Senior Faculty",
      },
      {
        name: "Rohini — Sector 10",
        address: "Institutional Area, Sector 10, Rohini, Delhi 110085",
        phone: "+91 91234 22222",
        meta: "CBT Lab · Study Lounge",
      },
      {
        name: "Dwarka — Sector 12",
        address: "Central Market, Sector 12, Dwarka, Delhi 110078",
        phone: "+91 91234 33333",
        meta: "Pre-Medical · Doubt Wing",
      },
      {
        name: "Karol Bagh — Central Delhi",
        address: "Ajmal Khan Road, Near Metro, Delhi 110005",
        phone: "+91 91234 44444",
        meta: "Library · AC Classrooms",
      },
    ],
  };

  const testimonials = [
    {
      quote:
        "Pramil Academy's faculty teach with clinical precision rather than rote memorization. My son secured his MBBS seat on his very first attempt.",
      author: "Dr. Alok Verma",
      role: "Physician & Parent · Patna",
    },
    {
      quote:
        "The weekly OMR diagnostics and personal doubt clinics turned my daughter’s fear of mathematics into her highest-scoring board subject at 98.4%.",
      author: "Suman & Ramesh Jha",
      role: "Parents · Gaya",
    },
    {
      quote:
        "More than an institute, it is a disciplined intellectual home. The computer-based test labs mirrored the exact pressure of JEE Main.",
      author: "Vikramjit Singh",
      role: "JEE Main 99.4%ile · Delhi NCR",
    },
  ];

  const faqs = [
    {
      q: "What distinguishes Pramil Academy from conventional coaching institutes?",
      a: "We pair 25+ years of offline classroom discipline with intentionally small batches (25–30 students), 4K audio-visual classrooms, 3-tier doubt clinics, and complimentary access to 100+ digital skill modules.",
    },
    {
      q: "How can students qualify for the VSAT 2026 Scholarship?",
      a: "Students may register online or at any of our 8 campuses across Bihar and Delhi. Meritorious performers receive up to a 100% tuition waiver along with a detailed Career Kundali diagnostic report.",
    },
    {
      q: "Are residential hostels and transport available?",
      a: "Yes. Separate, supervised air-conditioned hostels for boys and girls feature 24/7 silent study libraries and hygienic dining, complemented by a GPS-tracked city transport fleet.",
    },
    {
      q: "Can prospective students attend trial classes before enrolling?",
      a: "Yes. We offer two complimentary classroom sessions so students and parents can experience our teaching clarity and meet our faculty before making a commitment.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-neutral-950 font-sans selection:bg-[#0F6F7C] selection:text-white antialiased overflow-x-hidden">
      <Nav />

      {/* ===================================================================== */}
      {/* 1. EDITORIAL HERO SECTION                                             */}
      {/* ===================================================================== */}
      <section ref={heroRef} className="relative pt-32 md:pt-40 pb-16 md:pb-24 px-5 sm:px-8 overflow-hidden">
        {/* Subtle Architectural Background Grid (fades at edges) */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.55]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(15,111,124,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,111,124,0.09) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "radial-gradient(ellipse 80% 65% at 50% 30%, black 40%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 80% 65% at 50% 30%, black 40%, transparent 100%)",
          }}
        />

        {/* Soft Ambient Teal Glow */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[720px] h-[380px] bg-[#0F6F7C]/[0.10] rounded-full blur-[120px] pointer-events-none" />

        {/* Highlighted Study & Coding Motifs (Left Flank) */}
        <div className="hidden lg:block absolute top-28 left-8 xl:left-16 pointer-events-none select-none">
          <div className="relative text-[#0F6F7C]/25">
            <div className="absolute inset-4 rounded-full bg-[#0F6F7C]/10 blur-2xl" />
            <motion.svg
              width="180"
              height="180"
              viewBox="0 0 180 180"
              fill="none"
              animate={{ rotate: 360 }}
              transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
            >
              <circle cx="90" cy="90" r="78" stroke="currentColor" strokeWidth="1.35" strokeDasharray="4 6" />
              <ellipse cx="90" cy="90" rx="78" ry="28" stroke="currentColor" strokeWidth="1.35" />
              <ellipse cx="90" cy="90" rx="78" ry="28" transform="rotate(60 90 90)" stroke="currentColor" strokeWidth="1.35" />
              <ellipse cx="90" cy="90" rx="78" ry="28" transform="rotate(120 90 90)" stroke="currentColor" strokeWidth="1.35" />
              <circle cx="90" cy="90" r="5.5" fill="currentColor" />
            </motion.svg>
          </div>

          {/* Coding Bracket / Terminal Motif */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="mt-4 ml-6 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/70 backdrop-blur-md border border-[#0F6F7C]/20 shadow-sm text-[#0F6F7C]/80"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="16 18 22 12 16 6" />
              <polyline points="8 6 2 12 8 18" />
              <line x1="14" y1="4" x2="10" y2="20" />
            </svg>
            <span className="font-mono text-xs tracking-wider font-semibold">
              {"{ code · logic }"}
            </span>
          </motion.div>
        </div>

        {/* Highlighted Study & Coding Motifs (Right Flank) */}
        <div className="hidden lg:block absolute top-32 right-8 xl:right-16 pointer-events-none select-none">
          <div className="relative text-[#0F6F7C]/25 flex justify-end">
            <div className="absolute inset-4 rounded-full bg-[#0F6F7C]/10 blur-2xl" />
            <motion.svg
              width="170"
              height="170"
              viewBox="0 0 170 170"
              fill="none"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            >
              <path
                d="M25 50 C50 42, 72 48, 85 58 C98 48, 120 42, 145 50 L145 128 C120 120, 98 126, 85 136 C72 126, 50 120, 25 128 Z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <line x1="85" y1="58" x2="85" y2="136" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="85" cy="30" r="14" stroke="currentColor" strokeWidth="1.25" strokeDasharray="3 4" />
              <line x1="40" y1="74" x2="70" y2="70" stroke="currentColor" strokeWidth="1.25" />
              <line x1="40" y1="90" x2="70" y2="86" stroke="currentColor" strokeWidth="1.25" />
              <line x1="100" y1="70" x2="130" y2="74" stroke="currentColor" strokeWidth="1.25" />
              <line x1="100" y1="86" x2="130" y2="90" stroke="currentColor" strokeWidth="1.25" />
            </motion.svg>
          </div>

          {/* Terminal / Algorithm Motif */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="mt-4 mr-4 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/70 backdrop-blur-md border border-neutral-900/15 shadow-sm text-neutral-800/75"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="4 17 10 11 4 5" />
              <line x1="12" y1="19" x2="20" y2="19" />
            </svg>
            <span className="font-mono text-xs tracking-wider font-semibold">
              Python · AI · STEM
            </span>
          </motion.div>
        </div>

        {/* Highlighted Academic Notation Watermarks */}
        <div className="hidden xl:block absolute top-[24rem] left-24 font-serif italic text-3xl text-[#0F6F7C]/15 pointer-events-none select-none">
          ∑ f(x) · ΔE
        </div>
        <div className="hidden xl:block absolute top-[24rem] right-24 font-serif italic text-3xl text-neutral-900/12 pointer-events-none select-none">
          π · lim n→∞
        </div>

        <div className="relative max-w-7xl mx-auto">
          {/* Minimalist Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center gap-3 mb-8"
          >
            <span className="h-[1px] w-8 bg-neutral-300" />
            <span className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.2em] text-neutral-500">
              Est. 1999 · Academic &amp; Competitive Excellence
            </span>
            <span className="h-[1px] w-8 bg-neutral-300" />
          </motion.div>

          {/* Oversized Editorial Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="text-center text-5xl sm:text-7xl lg:text-[5.5rem] font-medium tracking-[-0.04em] leading-[0.98] text-neutral-950 max-w-5xl mx-auto mb-8"
          >
            Cultivating{" "}
            <span className="font-serif italic font-normal text-[#0F6F7C]">
              clarity,
            </span>{" "}
            discipline, and top ranks.
          </motion.h1>

          {/* Whisper-clean 1-line Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="text-center text-base sm:text-lg text-neutral-500 max-w-xl mx-auto leading-relaxed mb-10"
          >
            Foundational schooling, Board mastery, NEET &amp; JEE mentorship across eight smart campuses in Bihar and Delhi.
          </motion.p>

          {/* Sculptural Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center justify-center gap-4 mb-16 md:mb-20"
          >
            <Link
              href="/admission"
              className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-neutral-950 hover:bg-[#0F6F7C] text-white text-sm font-medium transition-all duration-300"
            >
              <span>Apply for 2026</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              href="/courses"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-neutral-300 hover:border-neutral-950 text-neutral-900 text-sm font-medium transition-all duration-300"
            >
              <span>Explore Programs</span>
            </Link>
          </motion.div>

          {/* Architectural Widescreen Cinema Frame */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-3xl sm:rounded-[2.25rem] overflow-hidden bg-neutral-200 aspect-[16/10] sm:aspect-[16/8] max-h-[600px] w-full shadow-2xl shadow-neutral-900/10"
          >
            <motion.div style={{ scale: imageScale }} className="w-full h-full">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeSlide}
                  src={heroSlides[activeSlide].src}
                  alt={heroSlides[activeSlide].caption}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
            </motion.div>

            {/* Subtle Bottom Vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

            {/* Minimal Bottom Bar */}
            <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-white">
              <span className="text-xs sm:text-sm font-mono tracking-wider text-white/90">
                {heroSlides[activeSlide].caption}
              </span>

              <div className="flex items-center gap-2">
                {heroSlides.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      idx === activeSlide ? "w-8 bg-white" : "w-2 bg-white/40 hover:bg-white/70"
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2. ARCHITECTURAL METRICS STRIP                                        */}
      {/* ===================================================================== */}
      <section className="border-y border-neutral-200/80 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-neutral-200/80">
            {[
              { value: "25+", label: "Years of Pedagogy" },
              { value: "25k+", label: "Alumni Mentored" },
              { value: "2,500+", label: "NEET & JEE Selections" },
              { value: "08", label: "Campuses in Bihar & Delhi" },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                {...fadeUp}
                transition={{ duration: 0.7, delay: idx * 0.08 }}
                className="py-10 sm:py-12 px-4 sm:px-8 first:pl-0"
              >
                <div className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-neutral-950 mb-2">
                  {stat.value}
                </div>
                <div className="text-xs font-mono uppercase tracking-widest text-neutral-500">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 3. EDITORIAL PHILOSOPHY (ABOUT)                                       */}
      {/* ===================================================================== */}
      <section className="py-24 md:py-32 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <motion.div {...fadeUp} className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] bg-neutral-200">
              <img
                src="/images/class.png"
                alt={brandName}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div {...fadeUp} className="lg:col-span-7">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#0F6F7C] block mb-6">
              Our Philosophy
            </span>

            <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.08] text-neutral-950 mb-8">
              We don’t teach to{" "}
              <span className="font-serif italic font-normal text-[#0F6F7C]">
                memorize.
              </span>{" "}
              We mentor to understand.
            </h2>

            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed mb-6 max-w-2xl">
              Since 1999, {brandName} has rejected crowded assembly-line coaching in favor of intimate, rigorous academic mentorship. Every batch is intentionally capped so faculty know how each student thinks, solves, and grows.
            </p>

            <p className="text-base text-neutral-500 leading-relaxed mb-10 max-w-2xl">
              By pairing 7+ offline core subjects with audio-visual laboratories, daily doubt clinics, and 100+ complimentary digital skill courses, we prepare students for both examination halls and lifelong leadership.
            </p>

            <div className="grid sm:grid-cols-2 gap-y-4 gap-x-8 py-6 border-y border-neutral-200 mb-10 text-sm text-neutral-800 font-medium">
              <div>01. Capped 1:15 Faculty Attention</div>
              <div>02. 3-Tier Daily Doubt Resolution</div>
              <div>03. Psychometric Career Kundali</div>
              <div>04. Weekly OMR &amp; CBT Analytics</div>
            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-950 hover:text-[#0F6F7C] transition-colors group"
            >
              <span>Read our story</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 4. ACADEMIC PATHWAYS (ANIMATED TAB FILTER)                            */}
      {/* ===================================================================== */}
      <section className="py-24 md:py-32 px-5 sm:px-8 bg-white border-t border-neutral-200/80">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#0F6F7C] block mb-4">
                Curriculum
              </span>
              <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-neutral-950">
                Academic{" "}
                <span className="font-serif italic font-normal text-[#0F6F7C]">
                  Pathways
                </span>
              </h2>
            </div>

            {/* Animated Pill Tabs */}
            <div className="flex flex-wrap gap-1.5 p-1.5 rounded-full bg-neutral-100 border border-neutral-200/70">
              {programWings.map((wing) => {
                const active = selectedWing === wing.id;
                return (
                  <button
                    key={wing.id}
                    onClick={() => setSelectedWing(wing.id)}
                    className={`relative px-4 py-2 rounded-full text-xs font-medium transition-colors duration-300 ${
                      active ? "text-white" : "text-neutral-600 hover:text-neutral-950"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="activeWingPill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 bg-neutral-950 rounded-full"
                      />
                    )}
                    <span className="relative z-10">{wing.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Minimalist Program Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course) => (
              <motion.div
                layout
                key={course.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="group flex flex-col justify-between rounded-2xl border border-neutral-200/90 bg-[#FAF9F6]/60 hover:bg-white hover:border-neutral-300 transition-all duration-300 overflow-hidden"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-neutral-200">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-7">
                    <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#0F6F7C] block mb-2">
                      {course.code}
                    </span>

                    <h3 className="text-xl font-medium tracking-tight text-neutral-950 mb-3">
                      {course.title}
                    </h3>

                    <p className="text-sm text-neutral-500 leading-relaxed mb-6">
                      {course.description}
                    </p>
                  </div>
                </div>

                <div className="px-7 pb-7 pt-4 border-t border-neutral-200/70 flex items-center justify-between text-xs">
                  <span className="font-mono text-neutral-500">
                    {course.duration} · {course.batch}
                  </span>
                  <Link
                    href="/admission"
                    className="inline-flex items-center gap-1 font-semibold text-neutral-950 group-hover:text-[#0F6F7C] transition-colors"
                  >
                    <span>Enroll</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 5. DARK OBSIDIAN BENTO — THE 360° ECOSYSTEM                           */}
      {/* ===================================================================== */}
      <section className="py-24 md:py-32 px-5 sm:px-8 bg-[#090B0C] text-white">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeUp} className="max-w-2xl mb-16">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#46B7C3] block mb-4">
              The Infrastructure
            </span>
            <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.08] mb-5">
              An ecosystem engineered for{" "}
              <span className="font-serif italic font-normal text-[#46B7C3]">
                deep focus.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
              Every detail—from acoustic smart classrooms to residential libraries and diagnostic testing—is designed to remove friction from learning.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {ecosystem.map((item, idx) => (
              <motion.div
                key={idx}
                {...fadeUp}
                transition={{ duration: 0.6, delay: idx * 0.06 }}
                className={`${item.span} group p-8 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/20 transition-all duration-300 flex flex-col justify-between min-h-[220px]`}
              >
                <div className="w-10 h-10 rounded-xl border border-white/15 flex items-center justify-center text-[#46B7C3] mb-8 group-hover:border-[#46B7C3]/50 transition-colors">
                  <item.icon className="w-5 h-5 stroke-[1.5]" />
                </div>

                <div>
                  <h3 className="text-lg font-medium tracking-tight text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 6. THE 4-PILLAR METHODOLOGY (EDITORIAL ROWS)                          */}
      {/* ===================================================================== */}
      <section className="py-24 md:py-32 px-5 sm:px-8 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#0F6F7C] block mb-4">
                Methodology
              </span>
              <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-neutral-950 mb-4">
                Four stages to{" "}
                <span className="font-serif italic font-normal text-[#0F6F7C]">
                  mastery.
                </span>
              </h2>
              <p className="text-sm text-neutral-500 leading-relaxed">
                A repeatable, scientific cadence followed across every subject and grade.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-neutral-200 border-y border-neutral-200">
              {methodology.map((step, idx) => (
                <motion.div
                  key={idx}
                  {...fadeUp}
                  className="py-7 sm:py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group hover:px-3 transition-all duration-300"
                >
                  <div className="flex items-baseline gap-6">
                    <span className="text-xs font-mono text-neutral-400 group-hover:text-[#0F6F7C] transition-colors">
                      {step.num}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-neutral-950">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-sm text-neutral-500 max-w-sm">
                    {step.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 7. HALL OF FAME (PORTRAIT GALLERY)                                    */}
      {/* ===================================================================== */}
      <section className="py-24 md:py-32 px-5 sm:px-8 bg-white border-t border-neutral-200/80">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#0F6F7C] block mb-4">
                Results
              </span>
              <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-neutral-950">
                Wall of{" "}
                <span className="font-serif italic font-normal text-[#0F6F7C]">
                  Excellence
                </span>
              </h2>
            </div>
            <p className="text-sm text-neutral-500 max-w-sm">
              Our alumni studying at AIIMS, IITs, and leading national universities.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {achievers.map((student, idx) => (
              <motion.div
                key={idx}
                {...fadeUp}
                transition={{ duration: 0.6, delay: idx * 0.07 }}
                className="group"
              >
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-neutral-100 mb-4">
                  <img
                    src={student.image}
                    alt={student.name}
                    className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                </div>
                <div className="text-xs font-mono uppercase tracking-wider text-[#0F6F7C] mb-1">
                  {student.rank}
                </div>
                <h3 className="text-lg font-medium text-neutral-950">
                  {student.name}
                </h3>
                <p className="text-xs text-neutral-500">{student.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 8. EDITORIAL TESTIMONIAL SHOWCASE                                     */}
      {/* ===================================================================== */}
      <section className="py-24 md:py-32 px-5 sm:px-8 bg-[#FAF9F6] border-t border-neutral-200/80">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#0F6F7C] block mb-10">
            Voices of Trust
          </span>

          <div className="min-h-[180px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45 }}
              >
                <blockquote className="font-serif italic text-2xl sm:text-4xl leading-snug text-neutral-900 mb-8">
                  &ldquo;{testimonials[activeTestimonial].quote}&rdquo;
                </blockquote>
                <div className="text-sm font-semibold text-neutral-950">
                  {testimonials[activeTestimonial].author}
                </div>
                <div className="text-xs font-mono uppercase tracking-widest text-neutral-500 mt-1">
                  {testimonials[activeTestimonial].role}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-3 mt-10">
            <button
              onClick={() =>
                setActiveTestimonial(
                  (prev) => (prev - 1 + testimonials.length) % testimonials.length
                )
              }
              className="w-10 h-10 rounded-full border border-neutral-300 hover:border-neutral-950 flex items-center justify-center transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() =>
                setActiveTestimonial((prev) => (prev + 1) % testimonials.length)
              }
              className="w-10 h-10 rounded-full border border-neutral-300 hover:border-neutral-950 flex items-center justify-center transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 9. CAMPUSES & VSAT SCHOLARSHIP                                        */}
      {/* ===================================================================== */}
      <section className="py-24 md:py-32 px-5 sm:px-8 bg-white border-t border-neutral-200/80">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#0F6F7C] block mb-4">
                Campuses
              </span>
              <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-neutral-950">
                Bihar &amp; Delhi NCR
              </h2>
            </div>

            <div className="inline-flex p-1 rounded-full bg-neutral-100 border border-neutral-200/80 self-start">
              {[
                { id: "bihar", label: "Bihar (4)" },
                { id: "delhi", label: "Delhi NCR (4)" },
              ].map((tab) => {
                const active = selectedCampusState === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedCampusState(tab.id)}
                    className={`relative px-5 py-2 rounded-full text-xs font-medium transition-colors ${
                      active ? "text-white" : "text-neutral-600 hover:text-neutral-950"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="campusPill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 bg-neutral-950 rounded-full"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {campuses[selectedCampusState].map((branch, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl border border-neutral-200/90 bg-[#FAF9F6]/60 hover:bg-white hover:border-neutral-300 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#0F6F7C] block mb-3">
                    {branch.meta}
                  </span>
                  <h3 className="text-base font-semibold text-neutral-950 mb-3">
                    {branch.name}
                  </h3>
                  <p className="text-xs text-neutral-500 leading-relaxed flex items-start gap-2 mb-4">
                    <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-neutral-400" />
                    <span>{branch.address}</span>
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-200/70 flex items-center justify-between text-xs">
                  <a
                    href={`tel:${branch.phone.replace(/[^0-9+]/g, "")}`}
                    className="inline-flex items-center gap-1.5 font-mono text-neutral-700 hover:text-[#0F6F7C]"
                  >
                    <Phone className="w-3 h-3" />
                    <span>{branch.phone}</span>
                  </a>
                  <Link
                    href="/contact"
                    className="font-medium text-neutral-950 hover:text-[#0F6F7C]"
                  >
                    Visit →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Minimalist VSAT Scholarship Banner */}
          <div className="rounded-3xl bg-[#0B3C43] text-white p-8 sm:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#46B7C3] block mb-3">
                 2026 Scholarship
              </span>
              <h3 className="text-2xl sm:text-4xl font-medium tracking-tight mb-3">
                Earn up to a{" "}
                <span className="font-serif italic font-normal text-[#46B7C3]">
                  100% tuition waiver
                </span>{" "}
                through merit.
              </h3>
              <p className="text-sm text-white/75 leading-relaxed">
                Appear for the  Scholarship Admission Test and receive a complimentary Career diagnostic profile.
              </p>
            </div>
            <Link
              href="/admission"
              className="shrink-0 inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-neutral-950 hover:bg-[#46B7C3] hover:text-neutral-950 text-sm font-semibold transition-all"
            >
              <span>Register for VSAT</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 10. MINIMALIST FAQ ACCORDION                                          */}
      {/* ===================================================================== */}
      <section className="py-24 px-5 sm:px-8 bg-[#FAF9F6] border-t border-neutral-200/80">
        <div className="max-w-3xl mx-auto">
          <div className="mb-12">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#0F6F7C] block mb-4">
              Questions
            </span>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-neutral-950">
              Admissions &amp; Academics
            </h2>
          </div>

          <div className="divide-y divide-neutral-200 border-y border-neutral-200">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="py-5">
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between text-left gap-4 py-1"
                  >
                    <span className="text-base font-medium text-neutral-950">
                      {faq.q}
                    </span>
                    <span className="text-neutral-400 shrink-0">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 pb-1 text-sm text-neutral-500 leading-relaxed">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 11. SCULPTURAL FINAL CTA                                              */}
      {/* ===================================================================== */}
      <section className="py-28 md:py-36 px-5 sm:px-8 bg-[#090B0C] text-white text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-500 block mb-6">
            Session 2026–27
          </span>
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-medium tracking-[-0.04em] leading-[1.02] mb-10">
            Begin their journey toward{" "}
            <span className="font-serif italic font-normal text-[#46B7C3]">
              excellence.
            </span>
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/admission"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-neutral-950 hover:bg-[#46B7C3] text-sm font-semibold transition-all duration-300"
            >
              <span>Apply for Admission</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/20 hover:border-white text-white text-sm font-medium transition-all duration-300"
            >
              <span>Book a Campus Visit</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
