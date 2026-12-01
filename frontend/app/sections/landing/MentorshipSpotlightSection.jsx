"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Clock,
  Layers,
  Users,
  ArrowRight,
  CheckCircle2,
  Star,
  BarChart3,
  Megaphone,
  Code2,
  ShieldCheck,
  Palette,
  PhoneCall,
} from "lucide-react";

const MENTORSHIP_TRACKS = [
  {
    id: "data-analytics",
    tab: "Data Analytics",
    icon: BarChart3,
    badge: "Job-Ready Cohort",
    rating: "4.9",
    reviews: "1.4K+ Reviews",
    title: "Data Analytics Mentorship Program",
    description:
      "Master Python, SQL, Power BI, and Excel through live mentor-led sessions and real enterprise datasets.",
    duration: "24 Weeks",
    projects: "12+ Case Studies",
    format: "Live + Recorded",
    image: "/images/instructor.png",
    skills: ["Python", "SQL", "Power BI", "Statistics"],
    outcomes: [
      "1:15 small-batch live mentor doubt clinics",
      "Real executive dashboards & SQL pipelines",
      "Mock interviews & hiring partner referrals",
    ],
  },
  {
    id: "digital-marketing",
    tab: "Digital Marketing",
    icon: Megaphone,
    badge: "AI-Integrated",
    rating: "4.9",
    reviews: "1.1K+ Reviews",
    title: "AI-Powered Digital Marketing Cohort",
    description:
      "Execute live SEO audits, Meta & Google Ads campaigns, performance funnels, and AI content workflows.",
    duration: "20 Weeks",
    projects: "8+ Live Campaigns",
    format: "Live Agency Labs",
    image: "/images/workshops.png",
    skills: ["SEO", "Meta Ads", "Google Ads", "GA4"],
    outcomes: [
      "Hands-on campaign execution with real budgets",
      "AI-assisted copy, creatives & funnel automation",
      "Agency portfolio review & placement prep",
    ],
  },
  {
    id: "web-dev",
    tab: "Web Development",
    icon: Code2,
    badge: "Flagship Cohort",
    rating: "4.9",
    reviews: "2.1K+ Reviews",
    title: "Full Stack Web & AI Engineering",
    description:
      "Build production-grade applications with React, Next.js, Node.js, PostgreSQL, and modern cloud deployment.",
    duration: "28 Weeks",
    projects: "6+ Production Apps",
    format: "Live Code Reviews",
    image: "/images/coding.jpg",
    skills: ["React", "Next.js", "Node.js", "PostgreSQL"],
    outcomes: [
      "Weekly PR & architecture reviews by senior devs",
      "System design, DSA & cloud deployment labs",
      "GitHub portfolio + mock technical interviews",
    ],
  },
  {
    id: "cyber-security",
    tab: "Cyber Security",
    icon: ShieldCheck,
    badge: "Hands-On Labs",
    rating: "4.8",
    reviews: "850+ Reviews",
    title: "Cyber Security & Ethical Hacking",
    description:
      "Learn network defense, vulnerability assessment, penetration testing, and cloud security fundamentals.",
    duration: "24 Weeks",
    projects: "15+ Lab Ranges",
    format: "Live Virtual Labs",
    image: "/images/modernLab.png",
    skills: ["VAPT", "Linux", "Network Sec", "SIEM"],
    outcomes: [
      "Guided capture-the-flag & penetration labs",
      "OWASP Top 10 & SOC incident response drills",
      "Security audit reporting & career mentorship",
    ],
  },
  {
    id: "ui-ux",
    tab: "UI/UX Design",
    icon: Palette,
    badge: "Portfolio Track",
    rating: "4.9",
    reviews: "780+ Reviews",
    title: "Product & UI/UX Design Mentorship",
    description:
      "Go from user research and wireframing in Figma to design systems, prototyping, and usability testing.",
    duration: "16 Weeks",
    projects: "5+ Design Systems",
    format: "Live Design Critiques",
    image: "/images/uiux.jpg",
    skills: ["Figma", "Design Systems", "Prototyping", "UX Research"],
    outcomes: [
      "End-to-end product case studies for Behance/Dribbble",
      "Live design critiques with senior product designers",
      "Interactive prototyping & developer handoff labs",
    ],
  },
];

export default function MentorshipSpotlightSection({ onRequestCallback }) {
  const [activeId, setActiveId] = useState(MENTORSHIP_TRACKS[0].id);
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const imageWrapRef = useRef(null);
  const imageRef = useRef(null);
  const detailsRef = useRef(null);
  const tabRefs = useRef([]);
  const hasMounted = useRef(false);

  const activeIndex = Math.max(
    0,
    MENTORSHIP_TRACKS.findIndex((t) => t.id === activeId)
  );
  const active = MENTORSHIP_TRACKS[activeIndex] || MENTORSHIP_TRACKS[0];

  // Scroll-triggered section entrance & image parallax
  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from("[data-ms-header]", {
        y: 32,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      gsap.from("[data-ms-tabs]", {
        y: 22,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-ms-tabs]",
          start: "top 88%",
          once: true,
        },
      });

      gsap.from(cardRef.current, {
        y: 44,
        opacity: 0,
        scale: 0.98,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 85%",
          once: true,
        },
      });

      // Subtle scrubbed parallax on the portrait inside its frame
      if (imageRef.current && imageWrapRef.current) {
        gsap.fromTo(
          imageRef.current,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: imageWrapRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Tab switch GSAP choreography
  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { clipPath: "inset(0 0 12% 0 round 16px)", opacity: 0.4 },
          {
            clipPath: "inset(0 0 0% 0 round 16px)",
            opacity: 1,
            duration: 0.55,
            ease: "power3.out",
          }
        );
      }
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { scale: 1.08 },
          { scale: 1, duration: 0.7, ease: "power3.out" }
        );
      }
      if (detailsRef.current) {
        gsap.fromTo(
          detailsRef.current.querySelectorAll("[data-ms-stagger]"),
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.055,
            ease: "power2.out",
            clearProps: "transform",
          }
        );
      }
    }, cardRef);

    return () => ctx.revert();
  }, [activeId]);

  const selectTab = (index) => {
    const track = MENTORSHIP_TRACKS[index];
    if (!track) return;
    setActiveId(track.id);
    const btn = tabRefs.current[index];
    if (btn) {
      btn.focus();
      btn.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  };

  const handleTabKeyDown = (e, index) => {
    const count = MENTORSHIP_TRACKS.length;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      selectTab((index + 1) % count);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      selectTab((index - 1 + count) % count);
    } else if (e.key === "Home") {
      e.preventDefault();
      selectTab(0);
    } else if (e.key === "End") {
      e.preventDefault();
      selectTab(count - 1);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="mentorship-programs"
      className="relative bg-[#F8FAFC] scroll-mt-20 isolate"
    >
      {/* Rounded Architectural Section Breaker */}
      <div className="relative rounded-t-[32px] sm:rounded-t-[48px] bg-gradient-to-b from-[#1553DB] via-[#0B32B0] to-[#021982] pt-12 pb-16 sm:pt-16 sm:pb-24 overflow-hidden shadow-[0_-20px_50px_-20px_rgba(13,19,61,0.22)]">
        {/* Floating Breaker Pill */}
        <div className="flex justify-center mb-6 px-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/12 backdrop-blur-md border border-white/20 text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-100 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFB800]" />
            <span>Cohort-Based Live Mentorship</span>
            <span className="text-white/35">•</span>
            <span className="text-white">350+ Hiring Partners</span>
          </div>
        </div>

        {/* Subtle architectural grid & soft ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_40%,black_50%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 -z-10 w-[860px] h-[380px] rounded-full bg-white/10 blur-3xl"
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2
            data-ms-header
            className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-white tracking-tight leading-[1.1]"
          >
            Mentorship Programs
          </h2>
          <p
            data-ms-header
            className="text-sm sm:text-base text-blue-100/85 mt-3 leading-relaxed"
          >
            Pick a structured cohort, build portfolio-ready projects, and unlock career opportunities.
          </p>
        </div>

        {/* Segmented Track Selector */}
        <div data-ms-tabs className="flex justify-center mb-8">
          <div
            role="tablist"
            aria-label="Mentorship program categories"
            className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-white/[0.08] backdrop-blur-md border border-white/15 shadow-lg max-w-full overflow-x-auto no-scrollbar snap-x"
          >
            {MENTORSHIP_TRACKS.map((track, idx) => {
              const selected = track.id === activeId;
              const TabIcon = track.icon;
              return (
                <button
                  key={track.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`tab-${track.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectTab(idx)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`relative shrink-0 snap-start inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-1 focus-visible:ring-offset-[#09123B] ${
                    selected
                      ? "bg-white text-[#0D133D] shadow-[0_10px_25px_-6px_rgba(2,10,45,0.5)]"
                      : "text-blue-100/85 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <TabIcon className={`w-4 h-4 shrink-0 ${selected ? "text-[#0745F2]" : ""}`} />
                  <span>{track.tab}</span>
                  {selected && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1 left-1/2 -translate-x-1/2 w-5 h-[2px] rounded-full bg-[#0745F2]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Showcase Card */}
        <div
          ref={cardRef}
          role="tabpanel"
          aria-labelledby={`tab-${active.id}`}
          className="relative rounded-[28px] bg-white border border-white/20 shadow-[0_32px_80px_-20px_rgba(2,10,45,0.65)] p-4 sm:p-6 lg:p-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-stretch">
            {/* Left: Editorial Visual Stage */}
            <div
              ref={imageWrapRef}
              className="lg:col-span-5 relative rounded-2xl overflow-hidden bg-[#0D133D] min-h-[340px] sm:min-h-[430px] group"
            >
              <img
                ref={imageRef}
                src={active.image}
                alt={active.title}
                className="w-full h-[112%] -mt-[6%] object-cover object-top will-change-transform"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/images/instructor.png";
                }}
              />

              {/* Refined Dark Scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D133D] via-[#0D133D]/25 to-transparent"
              />

              {/* Top-left Rating Pill */}
              <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-[#0F172A] text-xs font-bold shadow-md">
                <Star className="w-3.5 h-3.5 text-[#FFB800] fill-[#FFB800]" />
                <span>{active.rating}</span>
                <span className="text-slate-400 font-normal">·</span>
                <span className="text-slate-600 font-semibold">{active.reviews}</span>
              </div>

              {/* Bottom Glassmorphic Editorial Caption */}
              <div className="absolute inset-x-3 bottom-3 rounded-xl bg-[#0D133D]/80 backdrop-blur-md border border-white/15 p-4 text-white">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-[#FFE066] font-semibold">
                    0{activeIndex + 1} / {active.tab}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Enrolling
                  </span>
                </div>
                <p className="text-sm font-bold text-white mt-1">
                  1:15 Mentor Ratio · 200+ Hiring Partners
                </p>
              </div>
            </div>

            {/* Right: Program Details */}
            <div
              ref={detailsRef}
              className="lg:col-span-7 flex flex-col justify-between gap-6 py-1"
            >
              <div className="space-y-4">
                <div data-ms-stagger className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0745F2]/[0.08] border border-[#0745F2]/20 text-[#0745F2] text-xs font-bold">
                    {active.badge}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    {active.duration} · {active.format}
                  </span>
                </div>

                <h3
                  data-ms-stagger
                  className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#0F172A] tracking-tight leading-[1.15]"
                >
                  {active.title}
                </h3>

                <p
                  data-ms-stagger
                  className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl"
                >
                  {active.description}
                </p>

                <ul data-ms-stagger className="space-y-2.5 pt-1">
                  {active.outcomes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#0745F2] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Core Stack */}
              <div data-ms-stagger className="space-y-2.5 pt-2 border-t border-slate-100">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">
                  Core Stack Covered
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {active.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200/90 text-xs font-semibold text-[#0F172A] hover:border-[#0745F2]/40 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Architectural Metrics Strip */}
              <div
                data-ms-stagger
                className="grid grid-cols-3 rounded-2xl border border-slate-200/90 divide-x divide-slate-200/80 bg-[#F8FAFC]/70"
              >
                {[
                  { icon: Clock, label: "Duration", value: active.duration },
                  { icon: Layers, label: "Projects", value: active.projects },
                  { icon: Users, label: "Format", value: active.format },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-3 p-3 sm:p-4 min-w-0">
                    <span className="hidden sm:grid place-items-center w-9 h-9 rounded-xl bg-white border border-slate-200/80 text-[#0745F2] shrink-0 shadow-2xs">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-slate-500">{label}</p>
                      <p className="text-xs sm:text-sm font-extrabold text-[#0F172A] truncate">
                        {value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Row */}
              <div data-ms-stagger className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <Link
                  href="/courses"
                  className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0745F2] hover:bg-[#0535C4] text-white text-sm font-bold shadow-[0_12px_24px_-8px_rgba(7,69,242,0.55)] transition-all hover:-translate-y-0.5"
                >
                  <span>Explore Program</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <button
                  type="button"
                  onClick={() => onRequestCallback?.(active.title)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-[#0F172A] text-sm font-bold border border-slate-200 hover:border-[#0745F2]/40 transition-all hover:-translate-y-0.5"
                >
                  <PhoneCall className="w-4 h-4 text-[#0745F2]" />
                  <span>Request Callback</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
