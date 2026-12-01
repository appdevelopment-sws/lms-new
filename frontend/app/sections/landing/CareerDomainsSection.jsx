"use client";

import React from "react";
import Link from "next/link";
import {
  BarChart3,
  Megaphone,
  Code2,
  ShieldCheck,
  Palette,
  ArrowRight,
} from "lucide-react";

const DOMAINS = [
  {
    title: "Data Analytics",
    courses: "6+ Specialized Tracks",
    icon: BarChart3,
    color: "text-[#0745F2] bg-blue-50",
  },
  {
    title: "Digital Marketing",
    courses: "5+ Practical Cohorts",
    icon: Megaphone,
    color: "text-amber-600 bg-amber-50",
  },
  {
    title: "Web Development",
    courses: "8+ Full Stack Paths",
    icon: Code2,
    color: "text-emerald-600 bg-emerald-50",
  },
  {
    title: "Cyber Security",
    courses: "4+ Lab-Driven Tracks",
    icon: ShieldCheck,
    color: "text-indigo-600 bg-indigo-50",
  },
  {
    title: "UI/UX & Product",
    courses: "4+ Portfolio Cohorts",
    icon: Palette,
    color: "text-rose-600 bg-rose-50",
  },
];

export default function CareerDomainsSection() {
  const topDomains = DOMAINS.slice(0, 2);
  const bottomDomains = DOMAINS.slice(2, 5);

  return (
    <section className="relative py-20 bg-gradient-to-br from-[#021982] via-[#0428AE] to-[#021B8A] text-white overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:40px_40px]"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Row: Heading Left + 2 Cards Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6 pr-4">
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Explore Top Career Domains
            </h2>
            <p className="text-blue-100 text-sm sm:text-base mt-3 max-w-md leading-relaxed">
              Discover high-demand skill tracks designed with hiring managers to take you from fundamentals to job-ready mastery.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {topDomains.map((domain) => {
              const Icon = domain.icon;
              return (
                <Link
                  key={domain.title}
                  href="/courses"
                  className="group bg-white text-[#0F172A] rounded-2xl p-6 shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between min-h-[168px]"
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${domain.color}`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="mt-5">
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-extrabold">
                      {domain.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 flex items-center justify-between">
                      <span>{domain.courses}</span>
                      <ArrowRight className="w-4 h-4 text-[#0745F2] group-hover:translate-x-1 transition-transform" />
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Bottom Row: 3 Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {bottomDomains.map((domain) => {
            const Icon = domain.icon;
            return (
              <Link
                key={domain.title}
                href="/courses"
                className="group bg-white text-[#0F172A] rounded-2xl p-6 shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between min-h-[168px]"
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${domain.color}`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <div className="mt-5">
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-extrabold">
                    {domain.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 flex items-center justify-between">
                    <span>{domain.courses}</span>
                    <ArrowRight className="w-4 h-4 text-[#0745F2] group-hover:translate-x-1 transition-transform" />
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
