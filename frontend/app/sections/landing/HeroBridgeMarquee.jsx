"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const RIBBON_A = [
  "350+ Hiring Partners",
  "1:15 Mentor-to-Learner Ratio",
  "94% Career Readiness",
  "Live Production Capstones",
  "25K+ Learners Mentored",
  "1.2M+ Hands-On Hours",
];

const RIBBON_B = [
  "Data Analytics & BI",
  "Full Stack & AI Engineering",
  "AI-Powered Digital Marketing",
  "Cyber Security & VAPT",
  "Product & UI/UX Design",
  "Python · SQL · Power BI · Next.js",
];

/* Spacing is padding on each item (no flex gap) so two copies = exactly 50%
   of the track -> seamless loop. */
function Group({ items, sparkle, hidden }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((label, i) => (
        <div key={i} className="flex items-center whitespace-nowrap">
          <span className="text-[17px] sm:text-[22px] italic tracking-tight">{label}</span>
          <span aria-hidden="true" className={`mx-6 sm:mx-10 text-lg sm:text-2xl ${sparkle}`}>
            ✦
          </span>
        </div>
      ))}
    </div>
  );
}

export default function HeroBridgeMarquee() {
  const sectionRef = useRef(null);
  const ribbonARef = useRef(null);
  const ribbonBRef = useRef(null);
  const trackARef = useRef(null);
  const trackBRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // A drifts left, B drifts right
      const tlA = gsap.to(trackARef.current, {
        xPercent: -50,
        repeat: -1,
        duration: 38,
        ease: "none",
      });
      const tlB = gsap.fromTo(
        trackBRef.current,
        { xPercent: -50 },
        { xPercent: 0, repeat: -1, duration: 44, ease: "none" }
      );

      // Scroll-velocity boost + hover slow-down, smoothed per frame
      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
      });

      let hover = 1;
      let hoverTarget = 1;
      let boost = 0;
      const sec = sectionRef.current;
      const onEnter = () => (hoverTarget = 0.1);
      const onLeave = () => (hoverTarget = 1);
      sec.addEventListener("mouseenter", onEnter);
      sec.addEventListener("mouseleave", onLeave);

      const tick = () => {
        const v = st.isActive ? Math.abs(st.getVelocity()) : 0;
        boost += (Math.min(v / 300, 4) - boost) * 0.08;
        hover += (hoverTarget - hover) * 0.08;
        const s = hover * (1 + boost);
        tlA.timeScale(s);
        tlB.timeScale(s);
      };
      gsap.ticker.add(tick);

      // Entrance: ribbons swing in from flat to their tilt and cross
      gsap.fromTo(
        ribbonARef.current,
        { rotation: 0, opacity: 0, y: 40 },
        {
          rotation: -4,
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: sec, start: "top 85%", once: true },
        }
      );
      gsap.fromTo(
        ribbonBRef.current,
        { rotation: 0, opacity: 0, y: 40 },
        {
          rotation: 4,
          opacity: 1,
          y: 0,
          duration: 1,
          delay: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: sec, start: "top 85%", once: true },
        }
      );

      return () => {
        gsap.ticker.remove(tick);
        sec.removeEventListener("mouseenter", onEnter);
        sec.removeEventListener("mouseleave", onLeave);
        st.kill();
      };
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Program Highlights Ticker"
      className="relative -mt-1 w-full overflow-hidden h-[230px] sm:h-[300px] bg-gradient-to-b from-[#021982] via-[#0428AE] via-45% to-white"
      style={{ fontFamily: "var(--font-fraunces, Georgia, 'Times New Roman', serif)" }}
    >
      {/* Grid continuity from Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_bottom,black_30%,transparent_90%)]"
      />

      {/* Ribbon B (behind, tilts the other way) */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div
          ref={ribbonBRef}
          className="w-[150%] shrink-0 overflow-hidden bg-white py-3.5 sm:py-5 text-[#0D133D] border-y border-slate-200/80 shadow-[0_18px_40px_-12px_rgba(2,25,130,0.45)]"
          style={{ transform: "rotate(4deg)" }}
        >
          <div ref={trackBRef} className="flex w-max will-change-transform">
            <Group items={RIBBON_B} sparkle="text-[#0745F2]" />
            <Group items={RIBBON_B} sparkle="text-[#0745F2]" hidden />
          </div>
        </div>
      </div>

      {/* Ribbon A (on top) */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div
          ref={ribbonARef}
          className="w-[150%] shrink-0 overflow-hidden bg-gradient-to-r from-[#0745F2] to-[#1D4ED8] border-y border-white/25 py-3.5 sm:py-5 text-white shadow-[0_18px_40px_-12px_rgba(7,69,242,0.55)]"
          style={{ transform: "rotate(-4deg)" }}
        >
          <div ref={trackARef} className="flex w-max will-change-transform">
            <Group items={RIBBON_A} sparkle="text-blue-200" />
            <Group items={RIBBON_A} sparkle="text-blue-200" hidden />
          </div>
        </div>
      </div>
    </section>
  );
}