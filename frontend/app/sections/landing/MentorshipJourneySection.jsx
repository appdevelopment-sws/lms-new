"use client";

import React, { useState } from "react";
import {
  Compass,
  Code2,
  UserCheck,
  Rocket,
  Layers,
  ShieldCheck,
  Award,
  MonitorPlay,
} from "lucide-react";

const COHORT_STEPS = [
  {
    step: "01",
    title: "Live Concept Mastery",
    subtitle: "Interactive Classes, Zero Passive Watching",
    description:
      "Learn core fundamentals in live mentor-led sessions with instant Q&A, structured weekly milestones, and clear study roadmaps.",
    icon: MonitorPlay,
    highlight: "Daily live sessions + recorded library",
  },
  {
    step: "02",
    title: "Real-World Labs & Projects",
    subtitle: "Build Portfolio-Grade Deliverables",
    description:
      "Apply every module immediately in guided computer labs, coding sprints, business case studies, or OMR/CBT test simulations.",
    icon: Code2,
    highlight: "Hands-on capstones reviewed by seniors",
  },
  {
    step: "03",
    title: "1:15 Mentor Reviews",
    subtitle: "Personalized Feedback & Doubt Clinics",
    description:
      "Small-batch mentorship ensures no learner falls behind—get code reviews, rank diagnostics, and personalized improvement plans.",
    icon: UserCheck,
    highlight: "Dedicated mentor check-ins every week",
  },
  {
    step: "04",
    title: "Placement & Career Cell",
    subtitle: "From Resume Labs to Campus Drives",
    description:
      "Unlock mock interviews, soft-skill workshops, portfolio polish, and direct referrals to 350+ hiring partners and campus drives.",
    icon: Rocket,
    highlight: "94% placement assistance & alumni network",
  },
];

const WHY_PILLARS = [
  {
    icon: Layers,
    title: "Practical-First Pedagogy",
    desc: "70% hands-on lab execution and live problem solving instead of rote slide reading.",
  },
  {
    icon: Compass,
    title: "Hybrid & Campus Flexibility",
    desc: "Seamless access to smart classrooms, dedicated IT labs, and digital LMS resources.",
  },
  {
    icon: Award,
    title: "Recognized Credentials",
    desc: "University-aligned degrees and verified industry project certificates employers trust.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Career Outcomes",
    desc: "Structured progress tracking, attendance insights, and milestone-based readiness.",
  },
];

export default function MentorshipJourneySection({ displayBrand }) {
  const [activeStep, setActiveStep] = useState(0);
  const current = COHORT_STEPS[activeStep];
  const CurrentIcon = current.icon;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Part: Interactive Cohort Learning Model */}
        <div className="rounded-3xl bg-[#0B1120] text-white p-6 sm:p-10 lg:p-12 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#2563EB]/25 blur-3xl"
          />

          <div className="relative z-10 max-w-2xl mb-10">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#93C5FD] text-xs font-bold uppercase tracking-wider mb-3">
              The {displayBrand} Learning System
            </span>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-extrabold tracking-tight">
              How Our Cohort Model Turns Learners into Specialists
            </h2>
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Step Selector List */}
            <div className="lg:col-span-5 space-y-3">
              {COHORT_STEPS.map((item, idx) => {
                const isSelected = idx === activeStep;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start gap-4 ${
                      isSelected
                        ? "bg-white/10 border-[#60A5FA]/60 shadow-lg"
                        : "bg-white/[0.03] border-white/10 hover:bg-white/[0.06]"
                    }`}
                  >
                    <span
                      className={`font-[family-name:var(--font-display)] text-sm font-extrabold px-2.5 py-1 rounded-lg shrink-0 ${
                        isSelected
                          ? "bg-[#2563EB] text-white"
                          : "bg-white/10 text-slate-300"
                      }`}
                    >
                      {item.step}
                    </span>
                    <div>
                      <p className="font-[family-name:var(--font-display)] font-bold text-base text-white">
                        {item.title}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">{item.subtitle}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Step Detail Card */}
            <div className="lg:col-span-7 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800/90 border border-white/10 p-6 sm:p-8 flex flex-col justify-between min-h-[280px]">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#2563EB]/20 border border-[#60A5FA]/30 text-[#60A5FA] flex items-center justify-center mb-5">
                  <CurrentIcon className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#FFB800]">
                  Milestone {current.step}
                </span>
                <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-extrabold text-white mt-1.5">
                  {current.title}
                </h3>
                <p className="text-slate-300 mt-3 text-sm sm:text-base leading-relaxed">
                  {current.description}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  {current.highlight}
                </span>
                <span className="text-xs text-slate-400">
                  Step {activeStep + 1} of {COHORT_STEPS.length}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Part: Why Choose Bento Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 hover:border-blue-200 hover:bg-white hover:shadow-md transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#0F172A]">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
