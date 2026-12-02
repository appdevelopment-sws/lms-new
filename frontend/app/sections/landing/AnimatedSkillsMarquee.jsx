"use client";

import React from "react";
import {
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  Cloud,
  Briefcase,
  Award,
  Users,
  Laptop,
  Sparkles,
  Rocket,
  GraduationCap,
} from "lucide-react";

const ROW_ONE = [
  { label: "Data Analytics", Icon: BarChart3, color: "text-purple-600 bg-purple-100" },
  { label: "Python & AI/ML", Icon: BrainCircuit, color: "text-sky-600 bg-sky-100" },
  { label: "Full Stack Dev", Icon: Code2, color: "text-orange-600 bg-orange-100" },
  { label: "SQL & Databases", Icon: Database, color: "text-emerald-600 bg-emerald-100" },
  { label: "Cloud & DevOps", Icon: Cloud, color: "text-indigo-600 bg-indigo-100" },
  { label: "Live Mentorship", Icon: Users, color: "text-blue-600 bg-blue-100" },
];

const ROW_TWO = [
  { label: "Placement Support", Icon: Briefcase, color: "text-amber-600 bg-amber-100" },
  { label: "Industry Projects", Icon: Laptop, color: "text-teal-600 bg-teal-100" },
  { label: "Certification", Icon: Award, color: "text-rose-600 bg-rose-100" },
  { label: "Mock Interviews", Icon: Sparkles, color: "text-violet-600 bg-violet-100" },
  { label: "Career Launchpad", Icon: Rocket, color: "text-cyan-600 bg-cyan-100" },
  { label: "Expert Trainers", Icon: GraduationCap, color: "text-fuchsia-600 bg-fuchsia-100" },
];

function MarqueeTrack({ items, reverse = false }) {
  const repeated = [...items, ...items, ...items];
  return (
    <div className="group flex overflow-hidden select-none">
      <div
        className={`flex shrink-0 items-center gap-8 py-2 ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        } group-hover:[animation-play-state:paused]`}
      >
        {repeated.map((item, idx) => {
          const Icon = item.Icon;
          return (
            <div
              key={`${item.label}-${idx}`}
              className="inline-flex items-center gap-3 px-2 shrink-0"
            >
              <span
                className={`w-9 h-9 rounded-full flex items-center justify-center shadow-xs ${item.color}`}
              >
                <Icon className="w-4 h-4" />
              </span>
              <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0D133D]">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function AnimatedSkillsMarquee() {
  return (
    <section
      aria-label="Skills and Career Highlights"
      className="py-8 bg-slate-50/90 border-y border-slate-200/70 overflow-hidden"
    >
      <div className="space-y-3">
        <MarqueeTrack items={ROW_ONE} />
        <MarqueeTrack items={ROW_TWO} reverse />
      </div>

      <style jsx global>{`
        @keyframes marquee-scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.3333%);
          }
        }
        @keyframes marquee-scroll-reverse {
          0% {
            transform: translateX(-33.3333%);
          }
          100% {
            transform: translateX(0);
          }
        }
        .animate-marquee {
          animation: marquee-scroll 28s linear infinite;
        }
        .animate-marquee-reverse {
          animation: marquee-scroll-reverse 30s linear infinite;
        }
      `}</style>
    </section>
  );
}
