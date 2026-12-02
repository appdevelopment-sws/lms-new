"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionTemplate,
  useInView,
  animate,
  AnimatePresence,
} from "framer-motion";
import Link from "next/link";
import {
  Award,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  Users,
  Target,
  ArrowRight,
  Compass,
  Rocket,
  Briefcase,
  Code2,
  TrendingUp,
  Layers,
  Zap,
  PlayCircle,
  Globe2,
} from "lucide-react";
import TopBar from "../sections/TopBar";
import Nav from "../sections/Nav";
import Footer from "../sections/Footer";
import { brandName } from "../contants";

/* -------------------------------------------------------------------------- */
/*  1. Animated Count-Up Number                                               */
/* -------------------------------------------------------------------------- */
function AnimatedCounter({ to, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*  2. Magnetic Interactive Button                                            */
/* -------------------------------------------------------------------------- */
function MagneticButton({ children, href, className = "" }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18 });
  const springY = useSpring(y, { stiffness: 260, damping: 18 });

  const handleMouseMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * 0.22);
    y.set(dy * 0.22);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      <Link href={href} className={className}>
        {children}
      </Link>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  3. Cursor-Tracking Spotlight Card                                         */
/* -------------------------------------------------------------------------- */
function SpotlightCard({ children, className = "" }) {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const background = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, rgba(7, 69, 242, 0.11), transparent 75%)`;

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        mouseX.set(-300);
        mouseY.set(-300);
      }}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className={`group relative overflow-hidden rounded-3xl bg-white border border-blue-100 shadow-[0_10px_35px_-15px_rgba(13,19,61,0.12)] hover:border-[#0745F2]/40 hover:shadow-[0_24px_50px_-15px_rgba(7,69,242,0.2)] transition-colors ${className}`}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  4. 3D Interactive Tilt Hero Card                                          */
/* -------------------------------------------------------------------------- */
function HeroTiltShowcase({ brand }) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRX = useSpring(rotateX, { stiffness: 180, damping: 20 });
  const springRY = useSpring(rotateY, { stiffness: 180, damping: 20 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(-py * 14);
    rotateY.set(px * 14);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div style={{ perspective: 1000 }} className="w-full">
      <motion.div
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX: springRX, rotateY: springRY, transformStyle: "preserve-3d" }}
        className="relative rounded-[28px] bg-white/12 backdrop-blur-xl border border-white/25 p-6 sm:p-8 shadow-[0_30px_70px_-15px_rgba(2,25,130,0.45)]"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFB800] text-[#0D133D] text-xs font-extrabold">
            <span className="w-2 h-2 rounded-full bg-[#0745F2] animate-ping" />
            <span>Live Cohort Ecosystem</span>
          </div>
          <span className="text-xs font-semibold text-blue-100">Est. 1999</span>
        </div>

        <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-snug mb-2">
          {brand} Career Engine
        </h3>
        <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed mb-6">
          Move your cursor across this card. Every cohort blends live mentor
          sessions, production capstones, and direct hiring referrals.
        </p>

        {/* Animated Equalizer / Growth Bars */}
        <div className="rounded-2xl bg-[#0D133D]/55 border border-white/15 p-4 mb-5">
          <div className="flex items-center justify-between text-xs text-blue-100 mb-3">
            <span className="font-semibold">Placement Velocity</span>
            <span className="font-extrabold text-[#FFE066]">+94% Growth</span>
          </div>
          <div className="flex items-end gap-2 h-16">
            {[38, 54, 48, 72, 66, 86, 96].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: "15%" }}
                animate={{ height: `${h}%` }}
                transition={{
                  duration: 0.9,
                  delay: 0.25 + i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ scaleY: 1.12 }}
                className="flex-1 rounded-t-lg bg-gradient-to-t from-[#38BDF8] to-[#FFE066] origin-bottom cursor-pointer"
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl bg-white/10 border border-white/15 p-3">
            <div className="font-black text-lg text-[#FFE066]">200+</div>
            <div className="text-blue-100">Hiring Partners</div>
          </div>
          <div className="rounded-xl bg-white/10 border border-white/15 p-3">
            <div className="font-black text-lg text-white">1-on-1</div>
            <div className="text-blue-100">Mentor Reviews</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Data                                                                      */
/* -------------------------------------------------------------------------- */
const STATS = [
  { to: 25, suffix: "+", label: "Years of Excellence", Icon: Award },
  { to: 5000, suffix: "+", label: "Students Trained", Icon: Users },
  { to: 200, suffix: "+", label: "Hiring Partners", Icon: Briefcase },
  { to: 90, suffix: "%+", label: "Placement Success", Icon: TrendingUp },
];

const TABS = [
  {
    id: "story",
    label: "Our Story",
    icon: Compass,
    heading: "From a Single Classroom to a Career Launchpad",
    body: "Founded in 1999, we set out with one clear goal: eliminate outdated rote learning and replace it with hands-on mentorship from real industry practitioners.",
    bullets: [
      "Co-designed syllabi updated every quarter with hiring managers",
      "Small cohort sizes ensuring every student gets personal feedback",
      "Lifetime access to alumni networks and career clinics",
    ],
  },
  {
    id: "pedagogy",
    label: "Our Pedagogy",
    icon: Layers,
    heading: "Learn by Building Production Systems",
    body: "Instead of passive video lectures, learners spend 70% of their time writing code, analyzing real datasets, and defending architecture choices in live reviews.",
    bullets: [
      "Live interactive workshops & real-time doubt resolution",
      "Weekly production capstones reviewed by senior engineers",
      "AI-assisted mock interviews and portfolio storytelling",
    ],
  },
  {
    id: "placement",
    label: "Placement Engine",
    icon: Rocket,
    heading: "Direct Pathways to 200+ Hiring Partners",
    body: "Our dedicated placement cell partners directly with fast-growing startups and Fortune 500 teams to match verified graduates with high-growth roles.",
    bullets: [
      "ATS-proof resume engineering & GitHub showcase audits",
      "Unlimited 1-on-1 mock technical & HR interviews",
      "Direct interview referrals across India & global remote teams",
    ],
  },
];

const MILESTONES = [
  {
    year: "1999",
    title: "Foundation & Academic Vision",
    desc: "Started with a mission to bridge traditional academics and practical industry readiness.",
  },
  {
    year: "2014",
    title: "Tech & Analytics Expansion",
    desc: "Launched specialized cohorts in Data Analytics, Software Engineering, and Cloud Systems.",
  },
  {
    year: "2022",
    title: "Hybrid Live Cohort Model",
    desc: "Introduced interactive live mentorship, cloud labs, and 200+ corporate hiring partnerships.",
  },
  {
    year: "2026",
    title: "Next-Gen AI & Career Launchpad",
    desc: "Empowering 5000+ learners with GenAI, Full Stack, and Cloud Data Engineering tracks.",
  },
];

const MARQUEE_ROW_1 = [
  "Live Mentorship",
  "Industry Capstones",
  "Placement Support",
  "Mock Interviews",
  "1-on-1 Code Reviews",
];
const MARQUEE_ROW_2 = [
  "Data Analytics",
  "Python & GenAI",
  "Full Stack Engineering",
  "Cloud & DevOps",
  "SQL & Databases",
];

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState("story");
  const timelineRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });
  const timelineLineScale = useSpring(timelineProgress, {
    stiffness: 120,
    damping: 25,
  });

  const currentTab = TABS.find((t) => t.id === activeTab) || TABS[0];

  return (
    <main className="bg-[#F8FAFC] text-[#0D133D] font-sans selection:bg-[#0745F2] selection:text-white overflow-x-hidden">
      {/* Global Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0745F2] via-[#38BDF8] to-[#FFB800] origin-left z-[60]"
      />

      <TopBar />
      <Nav sticky />

      {/* ===================================================================== */}
      {/* ROYAL BLUE INTERACTIVE HERO (ZERO BLACK)                              */}
      {/* ===================================================================== */}
      <section className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#021982] via-[#0745F2] to-[#1D35EC] text-white overflow-hidden">
        {/* Animated Ambient Blobs */}
        <motion.div
          animate={{ x: [0, 35, 0], y: [0, -25, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#38BDF8]/25 blur-[110px]"
        />
        <motion.div
          animate={{ x: [0, -30, 0], y: [0, 25, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -bottom-28 -right-20 w-[440px] h-[440px] rounded-full bg-[#FFB800]/20 blur-[120px]"
        />

        {/* Architectural Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 border border-white/25 backdrop-blur-md text-xs font-bold uppercase tracking-wider text-[#FFE066]"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>About {brandName} · Est. 1999</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08]"
            >
              Building{" "}
              <span className="text-[#FFE066]">Industry-Ready</span>{" "}
              Talent Through Live Mentorship
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-base sm:text-lg text-blue-100 max-w-2xl leading-relaxed"
            >
              We unite practitioner-led cohorts, production capstones, and
              direct hiring partnerships to accelerate every learner&apos;s
              career trajectory.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <MagneticButton
                href="/courses"
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#FFB800] hover:bg-[#ffc633] text-[#0D133D] font-extrabold text-sm shadow-xl transition"
              >
                <span>Explore Courses</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </MagneticButton>

              <MagneticButton
                href="/admission"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/30 text-white font-bold text-sm backdrop-blur-md transition"
              >
                <PlayCircle className="w-4 h-4 text-[#FFE066]" />
                <span>Book Free Counseling</span>
              </MagneticButton>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <HeroTiltShowcase brand={brandName} />
          </motion.div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* FLOATING ANIMATED STATS BAR                                           */}
      {/* ===================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map((stat, idx) => {
            const Icon = stat.Icon;
            return (
              <SpotlightCard key={stat.label} className="p-5 sm:p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#0745F2]/10 text-[#0745F2] flex items-center justify-center shrink-0 group-hover:bg-[#0745F2] group-hover:text-white transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-black text-[#0D133D] leading-none">
                      <AnimatedCounter to={stat.to} suffix={stat.suffix} />
                    </div>
                    <div className="text-xs font-semibold text-slate-500 mt-1">
                      {stat.label}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* INTERACTIVE TABBED STORY / PEDAGOGY / PLACEMENT                       */}
      {/* ===================================================================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0745F2]/10 text-[#0745F2] text-xs font-bold uppercase tracking-wider mb-3">
            <Zap className="w-3.5 h-3.5" />
            Interactive Overview
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0D133D] tracking-tight">
            Click to Explore How{" "}
            <span className="text-[#0745F2]">{brandName}</span> Works
          </h2>
        </div>

        {/* Shared-Element Sliding Tabs */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex flex-wrap justify-center gap-2 p-1.5 rounded-full bg-white border border-blue-100 shadow-sm">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                    isActive ? "text-white" : "text-[#0D133D] hover:text-[#0745F2]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="aboutActiveTab"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[#0745F2] shadow-md"
                    />
                  )}
                  <Icon className="w-4 h-4 relative z-10" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Tab Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab.id}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-[28px] bg-white border border-blue-100 p-8 sm:p-10 shadow-[0_20px_50px_-20px_rgba(7,69,242,0.16)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-2xl sm:text-3xl font-black text-[#0D133D]">
                {currentTab.heading}
              </h3>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                {currentTab.body}
              </p>
              <ul className="space-y-3 pt-2">
                {currentTab.bullets.map((b, i) => (
                  <motion.li
                    key={b}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-start gap-3 text-sm font-semibold text-[#0D133D]"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#0745F2] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-gradient-to-br from-[#0745F2] to-[#0D133D] text-white p-6 sm:p-8 space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center text-[#FFE066]">
                  <currentTab.icon className="w-6 h-6" />
                </div>
                <div className="text-lg font-extrabold">
                  Designed for Measurable Outcomes
                </div>
                <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
                  Every module is tracked with weekly skill checkpoints, mentor
                  scores, and live project demos.
                </p>
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-2 text-xs font-extrabold text-[#FFE066] hover:underline"
                >
                  <span>See Curriculum Tracks</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* ===================================================================== */}
      {/* OPPOSING DUAL MARQUEE                                                 */}
      {/* ===================================================================== */}
      <section className="py-8 bg-white border-y border-blue-100 overflow-hidden space-y-3">
        <div className="flex overflow-hidden select-none">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            className="flex shrink-0 items-center gap-8 pr-8"
          >
            {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((item, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#0745F2]/8 border border-[#0745F2]/15 text-sm font-extrabold text-[#0D133D]"
              >
                <span className="w-2 h-2 rounded-full bg-[#0745F2]" />
                {item}
              </span>
            ))}
          </motion.div>
        </div>

        <div className="flex overflow-hidden select-none">
          <motion.div
            animate={{ x: ["-50%", "0%"] }}
            transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
            className="flex shrink-0 items-center gap-8 pr-8"
          >
            {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((item, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#FFB800]/15 border border-[#FFB800]/30 text-sm font-extrabold text-[#0D133D]"
              >
                <span className="w-2 h-2 rounded-full bg-[#FFB800]" />
                {item}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SCROLL-DRAWN JOURNEY TIMELINE                                         */}
      {/* ===================================================================== */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0745F2]/10 text-[#0745F2] text-xs font-bold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            Our Journey
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0D133D] tracking-tight">
            Decades of Academic Impact
          </h2>
        </div>

        <div ref={timelineRef} className="relative pl-10 ml-3 space-y-10">
          {/* Background Track */}
          <div className="absolute left-0 top-2 bottom-2 w-1 rounded-full bg-blue-100" />
          {/* Scroll-Animated Active Line */}
          <motion.div
            style={{ scaleY: timelineLineScale }}
            className="absolute left-0 top-2 bottom-2 w-1 rounded-full bg-gradient-to-b from-[#0745F2] via-[#38BDF8] to-[#FFB800] origin-top"
          />

          {MILESTONES.map((m, idx) => (
            <motion.div
              key={m.year}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="relative"
            >
              <span className="absolute -left-[46px] top-6 w-4 h-4 rounded-full bg-[#0745F2] ring-4 ring-blue-100" />
              <SpotlightCard className="p-6">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#0745F2]/10 text-[#0745F2] text-xs font-black tracking-wider">
                  {m.year}
                </span>
                <h3 className="text-lg font-extrabold text-[#0D133D] mt-2">
                  {m.title}
                </h3>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                  {m.desc}
                </p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* FINAL ROYAL-BLUE CTA                                                  */}
      {/* ===================================================================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-[#021982] via-[#0745F2] to-[#1D35EC] text-white p-10 sm:p-14 text-center shadow-2xl"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.25, 0.45, 0.25] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-[#38BDF8]/30 blur-3xl"
          />
          <div className="relative z-10 max-w-2xl mx-auto space-y-5">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              Ready to Accelerate Your Career?
            </h2>
            <p className="text-blue-100 text-sm sm:text-base">
              Join thousands of learners building real-world skills with{" "}
              {brandName}.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-4">
              <MagneticButton
                href="/admission"
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#FFB800] hover:bg-[#ffc633] text-[#0D133D] font-extrabold text-sm shadow-lg transition"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </MagneticButton>
              <MagneticButton
                href="/courses"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white font-bold text-sm transition"
              >
                <span>Browse Courses</span>
              </MagneticButton>
            </div>
          </div>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
