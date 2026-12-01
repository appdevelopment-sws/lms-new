"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Sparkles,
  ArrowRight,
  MapPin,
  Eye,
  X,
  ChevronLeft,
  ChevronRight,
  PhoneCall,
  Layers,
} from "lucide-react";
import TopBar from "../sections/TopBar";
import Nav from "../sections/Nav";
import Footer from "../sections/Footer";
import CardPatternOverlay from "../sections/landing/CardPatternOverlay";
import { usePlatformSettings } from "@/hooks/usePlatformSettings";
import { brandName } from "../contants";

const GALLERY_ITEMS = [
  {
    id: 1,
    category: "Classrooms & Labs",
    img: "/images/class.png",
    title: "Interactive Classrooms",
    description:
      "Engaging classroom environments designed to encourage active participation, live discussions, and collaborative learning.",
  },
  {
    id: 2,
    category: "Workshops & Mentors",
    img: "/images/workshops.png",
    title: "Hands-on Workshops",
    description:
      "Practical weekend workshops that help students apply theoretical concepts to real-world case studies and tools.",
  },
  {
    id: 3,
    category: "Classrooms & Labs",
    img: "/images/smartLearning.png",
    title: "Smart Learning Studio",
    description:
      "Audio-visual digital classrooms and interactive smart boards engineered for deeper conceptual clarity.",
  },
  {
    id: 4,
    category: "Workshops & Mentors",
    img: "/images/instructor.png",
    title: "Expert Faculty & Mentors",
    description:
      "Learn directly from experienced educators and industry practitioners dedicated to small-batch mentorship.",
  },
  {
    id: 5,
    category: "Career & Events",
    img: "/images/team.png",
    title: "Team Collaboration",
    description:
      "Encouraging peer teamwork, hackathons, and group projects to build communication and leadership skills.",
  },
  {
    id: 6,
    category: "Career & Events",
    img: "/images/projects.png",
    title: "Practical Capstones",
    description:
      "Build portfolio-ready applications, dashboards, and assessments that demonstrate real skill mastery.",
  },
  {
    id: 7,
    category: "Classrooms & Labs",
    img: "/images/modernLab.png",
    title: "Modern Computer & Science Labs",
    description:
      "State-of-the-art laboratories equipped with modern workstations and guided lab sessions.",
  },
  {
    id: 8,
    category: "Career & Events",
    img: "/images/stsuccess.png",
    title: "Student Achievements",
    description:
      "Celebrating learner milestones, board toppers, competitive selections, and successful career transitions.",
  },
  {
    id: 9,
    category: "Workshops & Mentors",
    img: "/images/livesession.png",
    title: "Live Doubt & Q&A Clinics",
    description:
      "Dedicated interactive sessions with real-time doubt resolution so no learner falls behind.",
  },
  {
    id: 10,
    category: "Career & Events",
    img: "/images/career.png",
    title: "Career & Placement Readiness",
    description:
      "Structured career guidance, mock interviews, and portfolio reviews to help learners succeed.",
  },
];

const GALLERY_CATEGORIES = [
  "All Spaces",
  "Classrooms & Labs",
  "Workshops & Mentors",
  "Career & Events",
];

export default function GalleryPage() {
  const settings = usePlatformSettings();
  const displayBrand = settings.platformName || brandName;

  const pageRef = useRef(null);
  const progressRef = useRef(null);

  const [selectedCategory, setSelectedCategory] = useState("All Spaces");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === "All Spaces") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  // GSAP scroll progress & section choreography
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const root = pageRef.current;
      if (!root) return;

      if (progressRef.current) {
        gsap.to(progressRef.current, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.15,
          },
        });
      }

      const revealCards = root.querySelectorAll("[data-gallery-reveal]");
      revealCards.forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true,
          },
        });
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, pageRef);

    const root = pageRef.current;
    let rafId = null;
    const scheduleRefresh = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => ScrollTrigger.refresh());
    };
    const ro =
      typeof ResizeObserver !== "undefined" && root
        ? new ResizeObserver(scheduleRefresh)
        : null;
    if (ro && root) ro.observe(root);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro?.disconnect();
      ctx.revert();
    };
  }, [selectedCategory]);

  // Lightbox keyboard navigation
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? 0 : (prev + 1) % GALLERY_ITEMS.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [lightboxIndex]);

  const activeLightboxItem =
    lightboxIndex !== null ? GALLERY_ITEMS[lightboxIndex] : null;

  return (
    <div
      ref={pageRef}
      className="min-h-screen bg-[#F8FAFC] text-[#0D133D] font-sans antialiased overflow-x-clip selection:bg-[#0745F2] selection:text-white"
    >
      {/* Top Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[60] h-[3px] pointer-events-none bg-transparent"
      >
        <div
          ref={progressRef}
          className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-[#0745F2] via-[#38BDF8] to-[#FFB800]"
        />
      </div>

      <TopBar />
      <Nav sticky />

      <main>
        {/* ================= ROYAL-BLUE HERO & COLLAGE ================= */}
        <section className="relative pt-14 pb-20 sm:pt-16 sm:pb-24 bg-gradient-to-br from-[#021982] via-[#0428AE] to-[#0745F2] text-white overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:44px_44px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[780px] h-[340px] rounded-full bg-[#38BDF8]/20 blur-3xl"
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Heading */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="text-center max-w-3xl mx-auto mb-12 sm:mb-14"
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-[0.14em] bg-white/12 border border-white/20 text-blue-100 backdrop-blur-md mb-5">
                <Sparkles className="w-3.5 h-3.5 text-[#FFE066]" />
                <span>On-Campus &amp; Learning Life • {displayBrand}</span>
              </span>

              <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.1] mb-5">
                Our Learning{" "}
                <span className="text-[#FFE066]">Environment</span>
              </h1>

              <p className="text-blue-100/90 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mx-auto">
                Explore moments from our smart classrooms, practical workshops, computer labs, and student achievements.
              </p>
            </motion.div>

            {/* Mobile Horizontal Collage */}
            <div className="md:hidden overflow-x-auto no-scrollbar pb-2">
              <div className="flex gap-4 w-max px-1">
                {GALLERY_ITEMS.slice(0, 8).map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLightboxIndex(i)}
                    className={`group relative flex-shrink-0 rounded-2xl overflow-hidden shadow-2xl border border-white/20 text-left cursor-pointer ${
                      i % 3 === 0
                        ? "w-[170px] h-[220px]"
                        : i % 3 === 1
                        ? "w-[150px] h-[190px] mt-5"
                        : "w-[140px] h-[175px]"
                    }`}
                  >
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D133D]/85 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-2.5 right-2.5 text-[11px] font-bold text-white truncate">
                      {item.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Desktop Bento Collage */}
            <div className="hidden md:grid md:grid-cols-4 gap-4 lg:gap-5 auto-rows-[165px]">
              {GALLERY_ITEMS.slice(0, 8).map((item, i) => (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(i)}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className={`group relative overflow-hidden rounded-3xl border border-white/20 bg-[#0D133D] shadow-[0_20px_50px_-15px_rgba(2,10,45,0.55)] text-left cursor-pointer ${
                    i === 0 || i === 5 ? "col-span-2 row-span-2" : ""
                  }`}
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D133D]/85 via-[#0D133D]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Eye className="w-4 h-4" />
                  </div>
                  <div className="absolute bottom-3.5 left-4 right-4">
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#FFE066] mb-0.5">
                      {item.category}
                    </span>
                    <p className="font-[family-name:var(--font-display)] text-sm sm:text-base font-extrabold text-white truncate">
                      {item.title}
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        {/* ================= FILTER BAR ================= */}
        <section className="sticky top-[62px] sm:top-[65px] z-30 bg-white/95 backdrop-blur-xl border-y border-slate-200/80 shadow-[0_8px_24px_-12px_rgba(13,19,61,0.08)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {GALLERY_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                      active
                        ? "bg-[#0745F2] text-white border-[#0745F2] shadow-[0_8px_20px_-6px_rgba(7,69,242,0.5)]"
                        : "bg-slate-100/80 text-slate-700 border-slate-200/80 hover:bg-[#0745F2]/[0.08] hover:text-[#0745F2]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <span className="text-xs font-semibold text-slate-500 inline-flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#0745F2]" />
              <span>
                Showing <strong className="text-[#0D133D]">{filteredItems.length}</strong> highlights
              </span>
            </span>
          </div>
        </section>

        {/* ================= ALTERNATING GALLERY STORIES ================= */}
        <section className="relative py-16 sm:py-24 bg-[#F8FAFC]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(7,69,242,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(7,69,242,0.03)_1px,transparent_1px)] [background-size:48px_48px]"
          />

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
            {filteredItems.map((item, index) => {
              const globalIndex = GALLERY_ITEMS.findIndex((g) => g.id === item.id);
              const reverse = index % 2 !== 0;

              return (
                <div
                  key={item.id}
                  data-gallery-reveal
                  className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-white via-[#F6F9FF] to-[#EBF2FF] border border-blue-200/75 shadow-[0_24px_60px_-20px_rgba(13,19,61,0.16)] p-4 sm:p-6 lg:p-8"
                >
                  <CardPatternOverlay variant="showcase" accent="blue" />

                  <div className="relative z-10 grid md:grid-cols-12 gap-7 lg:gap-10 items-center">
                    {/* Image Side */}
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(globalIndex)}
                      className={`md:col-span-6 relative group overflow-hidden rounded-2xl bg-[#0D133D] text-left cursor-pointer ${
                        reverse ? "md:order-2" : ""
                      }`}
                    >
                      <img
                        src={item.img}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-[260px] sm:h-[340px] object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D133D]/70 via-transparent to-transparent" />
                      <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 text-[#0D133D] text-xs font-bold shadow-md opacity-90 group-hover:opacity-100 transition">
                        <Eye className="w-3.5 h-3.5 text-[#0745F2]" />
                        <span>Preview</span>
                      </span>
                    </button>

                    {/* Text Side */}
                    <div
                      className={`md:col-span-6 space-y-5 px-1 sm:px-3 ${
                        reverse ? "md:order-1" : ""
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-[family-name:var(--font-mono)] text-xs font-bold px-2.5 py-1 rounded-lg bg-[#0745F2]/10 text-[#0745F2] border border-[#0745F2]/20">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          {item.category}
                        </span>
                      </div>

                      <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0D133D] tracking-tight leading-tight">
                        {item.title}
                      </h2>

                      <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                        {item.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => setLightboxIndex(globalIndex)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0745F2] hover:bg-[#0535C4] text-white text-xs sm:text-sm font-bold shadow-[0_10px_24px_-8px_rgba(7,69,242,0.55)] transition-all hover:-translate-y-0.5 cursor-pointer"
                        >
                          <Eye className="w-4 h-4" />
                          <span>View Full Photo</span>
                        </button>

                        <Link
                          href="/courses"
                          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-[#0D133D] text-xs sm:text-sm font-bold border border-blue-200/80 transition-all"
                        >
                          <span>Explore Courses</span>
                          <ArrowRight className="w-4 h-4 text-[#0745F2]" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ================= CAMPUS VISIT CTA ================= */}
        <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200/80">
          <div className="max-w-6xl mx-auto rounded-[28px] sm:rounded-[36px] bg-gradient-to-br from-[#021982] via-[#0428AE] to-[#0745F2] text-white p-8 sm:p-14 shadow-[0_30px_70px_-20px_rgba(2,25,130,0.45)] relative overflow-hidden border border-white/15">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:40px_40px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -bottom-16 w-80 h-80 bg-[#38BDF8]/20 rounded-full blur-3xl"
            />

            <div className="relative z-10 max-w-2xl space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/12 border border-white/20 text-[11px] uppercase font-bold tracking-[0.14em] text-[#FFE066]">
                <MapPin className="w-3.5 h-3.5" />
                <span>Visit Our Campus</span>
              </span>

              <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-extrabold leading-tight">
                Experience {displayBrand} In Person
              </h2>

              <p className="text-blue-100/90 text-sm sm:text-base leading-relaxed">
                {settings.address
                  ? `Visit us at ${settings.address} to tour our smart classrooms, labs, and meet our academic counselors.`
                  : `Book a guided campus visit to explore our smart classrooms, labs, and meet our academic counselors.`}
              </p>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold bg-[#FFB800] hover:bg-[#F59E0B] text-[#0D133D] text-sm transition-all shadow-lg shadow-black/20 hover:-translate-y-0.5"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Book Campus Visit</span>
                </Link>
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold border border-white/40 bg-white/[0.08] hover:bg-white/15 text-white text-sm transition-all backdrop-blur-sm"
                >
                  <span>Browse Courses</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Interactive Photo Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[70] bg-[#09123B]/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-3xl overflow-hidden bg-[#0D133D] border border-white/20 shadow-2xl text-white"
            >
              <button
                type="button"
                aria-label="Close photo preview"
                onClick={() => setLightboxIndex(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/50 hover:bg-black/75 border border-white/20 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative bg-black/40">
                <img
                  src={activeLightboxItem.img}
                  alt={activeLightboxItem.title}
                  className="w-full max-h-[68vh] object-contain mx-auto"
                />
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + GALLERY_ITEMS.length) %
                        GALLERY_ITEMS.length
                    )
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#0D133D] flex items-center justify-center shadow-lg cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % GALLERY_ITEMS.length)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#0D133D] flex items-center justify-center shadow-lg cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#FFE066]">
                    {activeLightboxItem.category}
                  </span>
                  <h3 className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-extrabold mt-0.5">
                    {activeLightboxItem.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-blue-100/85 mt-1">
                    {activeLightboxItem.description}
                  </p>
                </div>
                <span className="font-[family-name:var(--font-mono)] text-xs text-blue-200 shrink-0">
                  {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                  {String(GALLERY_ITEMS.length).padStart(2, "0")}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
