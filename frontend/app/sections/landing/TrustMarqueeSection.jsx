"use client";

import React from "react";
import { Building2, Briefcase, GraduationCap, ShieldCheck } from "lucide-react";

const HIRING_PARTNERS = [
  "TCS",
  "Infosys",
  "Wipro",
  "Accenture",
  "Cognizant",
  "HCLTech",
  "Tech Mahindra",
  "Capgemini",
  "Utkarsh Bank",
  "Zoho",
];

const IMPACT_PILLARS = [
  {
    icon: Briefcase,
    value: "350+",
    label: "Hiring & Industry Partners",
    accent: "text-[#2563EB] bg-blue-50",
  },
  {
    icon: GraduationCap,
    value: "40+",
    label: "Real-World Capstone Projects",
    accent: "text-[#10B981] bg-emerald-50",
  },
  {
    icon: Building2,
    value: "24x7",
    label: "Smart Labs & Doubt Support",
    accent: "text-[#F59E0B] bg-amber-50",
  },
  {
    icon: ShieldCheck,
    value: "AICTE",
    label: "Recognized & Industry Aligned",
    accent: "text-indigo-600 bg-indigo-50",
  },
];

export default function TrustMarqueeSection() {
  return (
    <section className="py-10 bg-white border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">
          Trusted by Learners &amp; Recognized Across Leading Hiring Networks
        </p>

        {/* Infinite Marquee Strip */}
        <div className="relative overflow-hidden py-2">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent z-10" />

          <div className="flex w-max animate-marquee gap-4">
            {[...HIRING_PARTNERS, ...HIRING_PARTNERS].map((partner, idx) => (
              <div
                key={`${partner}-${idx}`}
                className="px-6 py-3 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-700 font-[family-name:var(--font-display)] font-bold text-sm tracking-tight whitespace-nowrap hover:border-blue-300 hover:bg-blue-50/40 transition-colors"
              >
                {partner}
              </div>
            ))}
          </div>
        </div>

        {/* 4-Column Impact Metrics */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {IMPACT_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-50/70 border border-slate-200/70"
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${item.accent}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-extrabold text-[#0F172A] leading-none">
                    {item.value}
                  </p>
                  <p className="text-xs text-slate-600 font-medium mt-1">{item.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
