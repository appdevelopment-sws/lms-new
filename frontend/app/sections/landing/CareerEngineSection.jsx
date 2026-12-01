"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

/**
 * Coordinates operate inside the 760x460 diagram viewBox so the SVG curved
 * connectors and capsule pills stay locked in exact alignment across viewports.
 */
const DIAGRAM_WIDTH = 760;
const DIAGRAM_HEIGHT = 460;
const HUB_X = 112;
const HUB_Y = 230;
const HUB_INNER_RADIUS = 62;

const CAREER_NODES = [
  {
    label: "Resume Engineering",
    detail:
      "ATS-calibrated technical resumes reviewed 1-on-1 by hiring mentors.",
    x: 392,
    y: 44,
    angleDeg: -40,
  },
  {
    label: "1:1 Mentor Reviews",
    detail:
      "Weekly personalized code, dashboard, and system architecture critiques.",
    x: 478,
    y: 106,
    angleDeg: -26,
  },
  {
    label: "GitHub & Live Portfolio",
    detail:
      "Ship deployed production capstones recruiters can inspect and test live.",
    x: 438,
    y: 168,
    angleDeg: -13,
  },
  {
    label: "Mock Technical Interviews",
    detail:
      "Timed DSA, SQL, and domain interview simulations with actionable scorecards.",
    x: 378,
    y: 230,
    angleDeg: 0,
  },
  {
    label: "Soft Skills & Communication",
    detail:
      "Structured project storytelling, HR rounds, and offer negotiation prep.",
    x: 428,
    y: 292,
    angleDeg: 13,
  },
  {
    label: "Weekend Hackathons",
    detail:
      "48-hour collaborative sprints mirroring real product shipping cycles.",
    x: 478,
    y: 354,
    angleDeg: 26,
  },
  {
    label: "350+ Hiring Partner Drives",
    detail:
      "Curated placement drives and direct referrals across product startups & MNCs.",
    x: 392,
    y: 416,
    angleDeg: 40,
  },
];

function buildConnectorGeometry(node) {
  const rad = (node.angleDeg * Math.PI) / 180;
  const startRadius = HUB_INNER_RADIUS - 3;
  const sx = Number((HUB_X + startRadius * Math.cos(rad)).toFixed(1));
  const sy = Number((HUB_Y + startRadius * Math.sin(rad)).toFixed(1));
  const ex = node.x - 8;
  const ey = node.y;
  const dx = ex - sx;
  const dy = ey - sy;

  const isCenter = node.angleDeg === 0;
  const absAngle = Math.abs(node.angleDeg);
  const yPull = absAngle > 30 ? 0.8 : absAngle > 20 ? 0.72 : 0.65;

  const cx1 = Number((sx + dx * 0.34).toFixed(1));
  const cy1 = Number((sy + dy * yPull).toFixed(1));
  const cx2 = Number((ex - dx * 0.42).toFixed(1));
  const cy2 = ey;

  const curvePath = isCenter
    ? `M ${sx} ${sy} C ${cx1} ${sy}, ${cx2} ${ey}, ${ex} ${ey}`
    : `M ${sx} ${sy} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${ex} ${ey}`;

  const arrowPath = `M ${ex - 6} ${ey - 5} L ${ex} ${ey} L ${ex - 6} ${ey + 5}`;

  return { curvePath, arrowPath };
}

function HubEmblem() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      className="w-12 h-12 sm:w-14 sm:h-14 drop-shadow-sm"
      fill="none"
    >
      {/* Crisp white radial gear teeth / crown matching hub emblem silhouette */}
      <g fill="#FFFFFF">
        <rect x="29" y="6" width="6" height="9" rx="2" />
        <rect x="29" y="49" width="6" height="9" rx="2" />
        <rect x="6" y="29" width="9" height="6" rx="2" />
        <rect x="49" y="29" width="9" height="6" rx="2" />
        <rect
          x="13.5"
          y="13.5"
          width="6"
          height="9"
          rx="2"
          transform="rotate(-45 16.5 18)"
        />
        <rect
          x="44.5"
          y="41.5"
          width="6"
          height="9"
          rx="2"
          transform="rotate(-45 47.5 46)"
        />
        <rect
          x="44.5"
          y="13.5"
          width="6"
          height="9"
          rx="2"
          transform="rotate(45 47.5 18)"
        />
        <rect
          x="13.5"
          y="41.5"
          width="6"
          height="9"
          rx="2"
          transform="rotate(45 16.5 46)"
        />
      </g>
      {/* Dark navy core disc */}
      <circle cx="32" cy="32" r="19" fill="#0D133D" />
      <circle
        cx="32"
        cy="32"
        r="19"
        stroke="#FFFFFF"
        strokeOpacity="0.18"
        strokeWidth="1.5"
      />
      {/* Upward career trajectory / rocket launch glyph */}
      <path
        d="M32 20.5C35.2 23.4 37 27.6 37 32.1V35.2L39.6 37.8C40 38.2 39.7 39 39.1 39H35.2L33.6 36.8H30.4L28.8 39H24.9C24.3 39 24 38.2 24.4 37.8L27 35.2V32.1C27 27.6 28.8 23.4 32 20.5Z"
        fill="#FFFFFF"
      />
      <circle cx="32" cy="29.5" r="2.2" fill="#0745F2" />
      <path
        d="M29.6 41.2C30.2 42.5 31.1 43.4 32 44.2C32.9 43.4 33.8 42.5 34.4 41.2H29.6Z"
        fill="#FFE066"
      />
    </svg>
  );
}

export default function CareerEngineSection({ displayBrand = "Vigyan" }) {
  const sectionRef = useRef(null);
  const diagramRef = useRef(null);
  const pathRefs = useRef([]);
  const arrowRefs = useRef([]);
  const pillRefs = useRef([]);
  const hubRef = useRef(null);

  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const detailRegionId = useId();

  const activeIndex = hoveredIndex !== null ? hoveredIndex : selectedIndex;
  const activeNode = activeIndex !== null ? CAREER_NODES[activeIndex] : null;

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const validPaths = pathRefs.current.filter(Boolean);
      const validArrows = arrowRefs.current.filter(Boolean);
      const validPills = pillRefs.current.filter(Boolean);

      if (!diagramRef.current || validPaths.length === 0) return;

      validPaths.forEach((pathEl) => {
        const len = pathEl.getTotalLength();
        gsap.set(pathEl, {
          strokeDasharray: len,
          strokeDashoffset: len,
        });
      });

      gsap.set(validArrows, { opacity: 0, x: -4 });
      gsap.set(validPills, { opacity: 0, x: -12, scale: 0.96 });
      if (hubRef.current) {
        gsap.set(hubRef.current, { opacity: 0, scale: 0.86 });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: diagramRef.current,
          start: "top 86%",
          once: true,
        },
      });

      if (hubRef.current) {
        tl.to(hubRef.current, {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          ease: "back.out(1.4)",
          clearProps: "opacity,transform",
        });
      }

      tl.to(
        validPaths,
        {
          strokeDashoffset: 0,
          duration: 0.72,
          stagger: 0.045,
          ease: "power2.out",
          clearProps: "strokeDasharray,strokeDashoffset",
        },
        "-=0.22"
      )
        .to(
          validArrows,
          {
            opacity: 1,
            x: 0,
            duration: 0.25,
            stagger: 0.04,
            ease: "power2.out",
            clearProps: "opacity,transform",
          },
          "-=0.45"
        )
        .to(
          validPills,
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 0.42,
            stagger: 0.045,
            ease: "power3.out",
            clearProps: "opacity,transform",
          },
          "-=0.5"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleToggleNode = (idx) => {
    setSelectedIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      ref={sectionRef}
      id="career-engine"
      className="py-16 sm:py-22 bg-white overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-4 space-y-5 text-left">
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-[34px] lg:text-[36px] font-extrabold text-[#0F172A] tracking-tight leading-[1.14] text-balance">
              Land Your Dream Role with Structured Placement Prep
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed text-pretty max-w-md">
              Every cohort at {displayBrand} integrates dedicated career readiness
              — from portfolio engineering to mock interviews and direct hiring
              drives.
            </p>
            <div className="pt-1">
              <Link
                href="/career"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#0745F2] hover:bg-[#0535C4] text-white text-sm font-bold shadow-md shadow-blue-600/20 hover:-translate-y-0.5 transition-all focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#0745F2]"
              >
                <span>Explore Career Cell</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Hub-and-Spoke Diagram */}
          <div className="lg:col-span-8">
            {/* Desktop & Tablet Fan Diagram (md+) */}
            <div
              ref={diagramRef}
              className="hidden md:block relative w-full aspect-[760/460] select-none [container-type:inline-size]"
            >
              {/* Soft Outer Translucent Halo Ring */}
              <div
                ref={hubRef}
                className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                style={{
                  left: `${(HUB_X / DIAGRAM_WIDTH) * 100}%`,
                  top: `${(HUB_Y / DIAGRAM_HEIGHT) * 100}%`,
                  width: `${(204 / DIAGRAM_WIDTH) * 100}%`,
                  aspectRatio: "1 / 1",
                }}
              >
                <div className="w-full h-full rounded-full bg-[#E8EDFF]/85 motion-safe:animate-[pulse_4.5s_ease-in-out_infinite]" />
              </div>

              {/* Curved Radial Bezier Connectors & Open Chevrons */}
              <svg
                aria-hidden="true"
                viewBox={`0 0 ${DIAGRAM_WIDTH} ${DIAGRAM_HEIGHT}`}
                className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
                fill="none"
              >
                {CAREER_NODES.map((node, idx) => {
                  const { curvePath, arrowPath } = buildConnectorGeometry(node);
                  const isActive = activeIndex === idx;
                  const isDimmed = activeIndex !== null && !isActive;

                  return (
                    <g
                      key={node.label}
                      className="transition-opacity duration-200"
                      style={{ opacity: isDimmed ? 0.35 : 1 }}
                    >
                      <path
                        ref={(el) => {
                          pathRefs.current[idx] = el;
                        }}
                        d={curvePath}
                        stroke={isActive ? "#0745F2" : "#CBD5E1"}
                        strokeWidth={isActive ? 2.1 : 1.5}
                        strokeLinecap="round"
                        className="transition-[stroke,stroke-width] duration-200"
                      />
                      <path
                        ref={(el) => {
                          arrowRefs.current[idx] = el;
                        }}
                        d={arrowPath}
                        stroke={isActive ? "#0745F2" : "#CBD5E1"}
                        strokeWidth={isActive ? 2.1 : 1.5}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="transition-[stroke,stroke-width] duration-200"
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Central Vibrant Electric-Blue Hub */}
              <div
                aria-hidden="true"
                className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0745F2] shadow-[0_14px_34px_-10px_rgba(7,69,242,0.55)] flex items-center justify-center pointer-events-none z-10"
                style={{
                  left: `${(HUB_X / DIAGRAM_WIDTH) * 100}%`,
                  top: `${(HUB_Y / DIAGRAM_HEIGHT) * 100}%`,
                  width: `${((HUB_INNER_RADIUS * 2) / DIAGRAM_WIDTH) * 100}%`,
                  aspectRatio: "1 / 1",
                }}
              >
                <HubEmblem />
              </div>

              {/* 7 Staggered Capsule Pills with Neo-Brutalist Offset Shadow */}
              <ul role="list" className="contents">
                {CAREER_NODES.map((node, idx) => {
                  const isActive = activeIndex === idx;
                  const isSelected = selectedIndex === idx;

                  return (
                    <li
                      key={node.label}
                      className="absolute -translate-y-1/2 z-20"
                      style={{
                        left: `${(node.x / DIAGRAM_WIDTH) * 100}%`,
                        top: `${(node.y / DIAGRAM_HEIGHT) * 100}%`,
                      }}
                    >
                      <button
                        ref={(el) => {
                          pillRefs.current[idx] = el;
                        }}
                        type="button"
                        aria-pressed={isSelected}
                        aria-describedby={isActive ? detailRegionId : undefined}
                        onMouseEnter={() => setHoveredIndex(idx)}
                        onMouseLeave={() => setHoveredIndex(null)}
                        onFocus={() => setHoveredIndex(idx)}
                        onBlur={() => setHoveredIndex(null)}
                        onClick={() => handleToggleNode(idx)}
                        className={`inline-flex items-center justify-center rounded-full border-[1.5px] px-[2.5cqi] py-[1.15cqi] min-h-[36px] text-[clamp(11.5px,1.72cqi,13.5px)] font-semibold whitespace-nowrap cursor-pointer transition-[transform,box-shadow,border-color,background-color,color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#0745F2] ${
                          isActive
                            ? "bg-[#F4F7FF] border-[#0745F2] text-[#0745F2] -translate-x-0.5 -translate-y-0.5 shadow-[4px_4px_0px_#0745F2]"
                            : "bg-white border-[#0D133D] text-[#0D133D] shadow-[3px_3px_0px_#0D133D] hover:border-[#0745F2] hover:text-[#0745F2] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#0745F2]"
                        }`}
                      >
                        {node.label}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Mobile Hub-and-Spoke Vertical Branch Layout (< md) */}
            <div className="md:hidden">
              <div className="flex items-center gap-3.5 mb-3">
                <div className="relative flex items-center justify-center shrink-0">
                  <div className="w-20 h-20 rounded-full bg-[#E8EDFF]/90 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-[#0745F2] shadow-lg shadow-blue-600/30 flex items-center justify-center">
                      <HubEmblem />
                    </div>
                  </div>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#0745F2]">
                    Career Engine
                  </p>
                  <p className="font-[family-name:var(--font-display)] text-base font-extrabold text-[#0F172A]">
                    7-Pillar Placement System
                  </p>
                </div>
              </div>

              <ul
                role="list"
                className="relative pl-8 space-y-3 before:content-[''] before:absolute before:left-[18px] before:-top-3 before:bottom-6 before:w-[1.5px] before:bg-slate-200"
              >
                {CAREER_NODES.map((node, idx) => {
                  const isSelected = selectedIndex === idx;
                  return (
                    <li key={node.label} className="relative">
                      {/* Curved mobile branch tick with chevron */}
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 28 24"
                        className="absolute -left-[14px] top-1/2 -translate-y-1/2 w-7 h-6 pointer-events-none"
                        fill="none"
                      >
                        <path
                          d="M 0.75 0 C 0.75 11, 5 12, 23 12"
                          stroke={isSelected ? "#0745F2" : "#CBD5E1"}
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                        <path
                          d="M 19 8.5 L 23.5 12 L 19 15.5"
                          stroke={isSelected ? "#0745F2" : "#CBD5E1"}
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>

                      <button
                        type="button"
                        aria-pressed={isSelected}
                        aria-describedby={isSelected ? detailRegionId : undefined}
                        onClick={() => handleToggleNode(idx)}
                        className={`w-full sm:w-auto text-left inline-flex items-center justify-between gap-3 rounded-full border-[1.5px] px-4 sm:px-5 py-2.5 min-h-[44px] text-[13px] sm:text-sm font-semibold cursor-pointer transition-all focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#0745F2] ${
                          isSelected
                            ? "bg-[#F4F7FF] border-[#0745F2] text-[#0745F2] shadow-[3px_3px_0px_#0745F2]"
                            : "bg-white border-[#0D133D] text-[#0D133D] shadow-[3px_3px_0px_#0D133D]"
                        }`}
                      >
                        <span>{node.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Quiet Fixed-Height Detail Readout (Zero Layout Shift) */}
            <div
              id={detailRegionId}
              aria-live="polite"
              className="mt-4 md:mt-2 min-h-[38px] flex items-center justify-start md:justify-center"
            >
              {activeNode ? (
                <p className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F4F7FF] border border-blue-200/80 text-xs sm:text-[13px] text-[#0F172A] font-medium">
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rounded-full bg-[#0745F2] shrink-0"
                  />
                  <span>
                    <strong className="font-bold text-[#0745F2]">
                      {activeNode.label}:
                    </strong>{" "}
                    {activeNode.detail}
                  </span>
                </p>
              ) : (
                <p className="text-xs text-slate-400 font-medium px-1">
                  Hover or select any pillar to see what&apos;s included
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
