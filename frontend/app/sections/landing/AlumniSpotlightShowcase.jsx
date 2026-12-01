"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  PhoneCall,
  Download,
  Star,
  MonitorPlay,
  Hourglass,
  Box,
  Radio,
} from "lucide-react";

const COLUMN_ONE = [
  { name: "Ankit", company: "TCS", image: "/images/pic4.jpg" },
  { name: "Priya", company: "Infosys", image: "/images/stsuccess.png" },
  { name: "Saurabh", company: "Tech Mahindra", image: "/images/pic5.jpg" },
  { name: "Neha", company: "Deloitte", image: "/images/instructor.png" },
];

const COLUMN_TWO = [
  { name: "Gauri", company: "Razorpay", image: "/images/team.png" },
  { name: "Riya", company: "Axis Bank", image: "/images/workshops.png" },
  { name: "Arjun", company: "Accenture", image: "/images/blog2.png" },
  { name: "Karan", company: "Wipro", image: "/images/blog3.png" },
];

const COLUMN_THREE = [
  { name: "Abhishek", company: "Flipkart", image: "/images/pic2.jpg" },
  { name: "Pooja", company: "Zomato", image: "/images/blog4.png" },
  { name: "Yogesh", company: "Bandhan Bank", image: "/images/blog5.png" },
  { name: "Meera", company: "Swiggy", image: "/images/pic1.png" },
];

const STATS = [
  {
    icon: Star,
    value: "4.9/5",
    label: "Rating",
    sub: "(2,400+ Reviews)",
    iconClass: "text-[#FFE066] fill-[#FFE066]",
  },
  {
    icon: MonitorPlay,
    value: "120+",
    label: "Hours",
    sub: "Live Classes",
    iconClass: "text-blue-200",
  },
  {
    icon: Hourglass,
    value: "20",
    label: "Weeks",
    sub: "Program Duration",
    iconClass: "text-blue-200",
  },
  {
    icon: Box,
    value: "20+",
    label: "Projects",
    sub: "Learn-by-doing",
    iconClass: "text-blue-200",
  },
];

function MarqueeColumn({ items, animClass }) {
  return (
    <div className="overflow-hidden h-full">
      <div className={`flex flex-col will-change-transform ${animClass}`}>
        {[...items, ...items].map((alumni, idx) => {
          const isDuplicate = idx >= items.length;
          return (
            <div
              key={`${alumni.name}-${idx}`}
              aria-hidden={isDuplicate || undefined}
              className="pb-3 sm:pb-4"
            >
              <div className="rounded-2xl bg-gradient-to-b from-white/[0.15] to-white/[0.06] border border-white/20 backdrop-blur-md p-2.5 sm:p-3 text-center shadow-[0_14px_30px_-12px_rgba(2,10,45,0.55)] hover:border-white/40 transition-colors">
                <p className="text-[11px] sm:text-xs font-semibold text-white/95 mb-2 truncate">
                  {alumni.name}
                </p>
                <div className="aspect-square w-full rounded-xl overflow-hidden bg-[#0D133D]/70 ring-1 ring-white/20">
                  <img
                    src={alumni.image}
                    alt={`${alumni.name} placed at ${alumni.company}`}
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/images/instructor.png";
                    }}
                  />
                </div>
                <p className="mt-2 sm:mt-2.5 text-[10px] sm:text-[11px] font-extrabold tracking-wide text-blue-100 uppercase truncate">
                  {alumni.company}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function AlumniSpotlightShowcase({ displayBrand, onTalkToAdvisor }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const items = sectionRef.current?.querySelectorAll("[data-alumni-stagger]");
      if (items && items.length > 0) {
        gsap.from(items, {
          y: 26,
          opacity: 0,
          duration: 0.75,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="alumni-showcase"
      aria-label="Flagship Cohort & Alumni Placements"
      className="py-12 sm:py-16 bg-white"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="relative rounded-[28px] sm:rounded-[36px] bg-gradient-to-br from-[#021982] via-[#0428AE] to-[#0745F2] text-white overflow-hidden shadow-[0_32px_80px_-24px_rgba(2,25,130,0.45)] border border-white/15">
          {/* Architectural Grid & Ambient Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:44px_44px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -left-20 w-[420px] h-[420px] rounded-full bg-[#38BDF8]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 right-10 w-[460px] h-[460px] rounded-full bg-[#0D133D]/55 blur-3xl"
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center px-5 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-0">
            {/* Left Content Column */}
            <div className="lg:col-span-6 space-y-6 lg:py-14">
              {/* Split Live Pill */}
              <div
                data-alumni-stagger
                className="inline-flex items-center rounded-full bg-white/15 backdrop-blur-md border border-white/20 p-1 pr-3.5 shadow-sm"
              >
                <span className="px-3 py-1 rounded-full bg-white text-[#0D133D] text-[11px] font-extrabold tracking-tight">
                  AI Powered
                </span>
                <span className="inline-flex items-center gap-1.5 pl-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-blue-100">
                  <Radio className="w-3.5 h-3.5 text-[#FFE066] animate-pulse" />
                  <span>Live Online</span>
                </span>
              </div>

              {/* Headline */}
              <h2
                data-alumni-stagger
                className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.12]"
              >
                AI-Powered Digital Marketing &amp; Career Cohorts
              </h2>

              {/* Supporting Copy */}
              <p
                data-alumni-stagger
                className="text-sm sm:text-[15px] text-blue-100/90 leading-relaxed max-w-xl"
              >
                Upskill and build a rewarding career with {displayBrand}&apos;s mentor-led programs. Work on 20+ production projects, build a job-ready portfolio, and join alumni placed across top MNCs and fast-growing startups.
              </p>

              {/* CTA Row */}
              <div
                data-alumni-stagger
                className="flex flex-wrap items-center gap-3 pt-1"
              >
                <button
                  type="button"
                  onClick={() =>
                    onTalkToAdvisor?.("AI-Powered Digital Marketing & Career Cohort")
                  }
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-white/45 bg-white/[0.08] hover:bg-white/18 text-white text-xs sm:text-sm font-bold backdrop-blur-sm transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4 text-[#FFE066]" />
                  <span>Talk to Program Advisor</span>
                </button>

                <Link
                  href="/courses"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-blue-50 text-[#0D133D] text-xs sm:text-sm font-bold shadow-[0_12px_28px_-8px_rgba(2,10,45,0.55)] transition-all hover:-translate-y-0.5"
                >
                  <Download className="w-4 h-4 text-[#0745F2]" />
                  <span>Explore Curriculum</span>
                </Link>
              </div>

              {/* 4 Frosted Stat Tiles */}
              <div
                data-alumni-stagger
                className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2"
              >
                {STATS.map(({ icon: Icon, value, label, sub, iconClass }) => (
                  <div
                    key={label}
                    className="rounded-2xl bg-white/[0.09] hover:bg-white/[0.15] border border-white/20 backdrop-blur-md px-3 py-3.5 text-center transition-colors"
                  >
                    <Icon className={`w-4 h-4 mx-auto mb-1.5 ${iconClass}`} />
                    <p className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-extrabold text-white leading-none">
                      {value}
                    </p>
                    <p className="text-xs font-bold text-blue-100 mt-1.5">
                      {label}
                    </p>
                    <p className="text-[10px] text-blue-200/80 mt-0.5 leading-tight">
                      {sub}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Animated 3-Column Alumni Wall */}
            <div className="lg:col-span-6">
              <div
                aria-label="Placed learners showcase"
                className="marquee-stage grid grid-cols-3 gap-3 sm:gap-4 h-[380px] sm:h-[460px] lg:h-[540px] [mask-image:linear-gradient(to_bottom,transparent_0%,black_14%,black_86%,transparent_100%)]"
              >
                <MarqueeColumn items={COLUMN_ONE} animClass="animate-vertical-up" />
                <MarqueeColumn items={COLUMN_TWO} animClass="animate-vertical-down" />
                <MarqueeColumn
                  items={COLUMN_THREE}
                  animClass="animate-vertical-up-slow"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
