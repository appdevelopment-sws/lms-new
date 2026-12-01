"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function LandingChoreographer({ children }) {
  const mainRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const mainEl = mainRef.current;
      if (!mainEl) return;

      // 1. Global Top Scroll Progress Bar
      if (progressRef.current) {
        gsap.to(progressRef.current, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: mainEl,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.15,
          },
        });
      }

      // 2. Hero subtle parallax depth
      const heroImg = mainEl.querySelector('section[aria-label="Featured Banners"] img');
      if (heroImg) {
        gsap.to(heroImg, {
          yPercent: 8,
          scale: 1.04,
          ease: "none",
          scrollTrigger: {
            trigger: heroImg.closest("section"),
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // 3. Universal section heading & card stagger reveals (skip Hero, Bridge, Mentorship which have custom choreography)
      const sections = Array.from(mainEl.querySelectorAll("section"));
      sections.forEach((sec) => {
        if (
          sec.getAttribute("aria-label") === "Featured Banners" ||
          sec.getAttribute("aria-label") === "Program Highlights Ticker" ||
          sec.id === "mentorship-programs" ||
          sec.id === "alumni-showcase"
        ) {
          return;
        }

        const headings = sec.querySelectorAll("h2, h3");
        if (headings.length > 0) {
          gsap.from(headings, {
            y: 22,
            opacity: 0,
            duration: 0.65,
            stagger: 0.06,
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: sec,
              start: "top 95%",
              once: true,
            },
          });
        }

        // Animate cards / grid children cleanly
        const cards = sec.querySelectorAll(
          ".rounded-3xl, .rounded-2xl, form"
        );
        if (cards.length > 0) {
          gsap.from(cards, {
            y: 24,
            opacity: 0,
            scale: 0.98,
            duration: 0.65,
            stagger: { amount: 0.25, from: "start" },
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: sec,
              start: "top 95%",
              once: true,
            },
          });
        }
      });

      // 4. Impact Bento animated stat counters (350+, 94%, 1.2M+)
      const statCounters = mainEl.querySelectorAll("[data-count-to]");
      statCounters.forEach((el) => {
        const target = parseFloat(el.getAttribute("data-count-to") || "0");
        const suffix = el.getAttribute("data-count-suffix") || "";
        const decimals = parseInt(el.getAttribute("data-count-decimals") || "0", 10);
        const obj = { val: 0 };

        gsap.to(obj, {
          val: target,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${obj.val.toFixed(decimals)}${suffix}`;
          },
        });
      });

      // 5. Floating constellation gentle continuous motion (CareerHighlightSection avatars/pills)
      const floaters = mainEl.querySelectorAll("[data-gsap-float]");
      floaters.forEach((el, i) => {
        gsap.to(el, {
          y: i % 2 === 0 ? -9 : 9,
          rotation: i % 2 === 0 ? 1.5 : -1.5,
          duration: 2.8 + (i % 3) * 0.6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      // Refresh ScrollTrigger after initial layout settles
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, mainRef);

    const mainEl = mainRef.current;
    let refreshRaf = null;
    const scheduleRefresh = () => {
      if (refreshRaf) cancelAnimationFrame(refreshRaf);
      refreshRaf = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    };

    const ro =
      typeof ResizeObserver !== "undefined" && mainEl
        ? new ResizeObserver(scheduleRefresh)
        : null;
    if (ro && mainEl) {
      ro.observe(mainEl);
    }
    window.addEventListener("load", scheduleRefresh);

    return () => {
      if (refreshRaf) cancelAnimationFrame(refreshRaf);
      ro?.disconnect();
      window.removeEventListener("load", scheduleRefresh);
      ctx.revert();
    };
  }, []);

  return (
    <>
      {/* Fixed Awwwards-style Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-[3px] pointer-events-none bg-transparent"
      >
        <div
          ref={progressRef}
          className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-[#0745F2] via-[#38BDF8] to-[#FFB800]"
        />
      </div>

      <main ref={mainRef}>{children}</main>
    </>
  );
}
