"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CardPatternOverlay from "./CardPatternOverlay";
import {
  usePublicCatalog,
  DOMAIN_CARD_THEMES,
  getCategoryIcon,
} from "@/hooks/usePublicCatalog";

function DomainCard({ domain }) {
  const Icon = domain.icon;
  return (
    <Link
      href={`/courses?category=${encodeURIComponent(domain.title)}`}
      className={`group relative overflow-hidden bg-gradient-to-br ${domain.surface} text-[#0F172A] rounded-2xl p-6 shadow-xl border border-white/60 hover:-translate-y-1 hover:shadow-2xl transition-[transform,box-shadow] duration-300 flex flex-col justify-between min-h-[168px]`}
    >
      <CardPatternOverlay variant="tile" accent={domain.accent} showTopBar={false} />

      <div
        className={`relative z-10 w-12 h-12 rounded-xl border flex items-center justify-center shadow-xs ${domain.color}`}
      >
        <Icon className="w-6 h-6" />
      </div>
      <div className="relative z-10 mt-5">
        <h3 className="font-[family-name:var(--font-display)] text-lg font-extrabold">
          {domain.title}
        </h3>
        <p className="text-xs text-slate-600 mt-1 flex items-center justify-between font-medium">
          <span>{domain.coursesLabel}</span>
          <ArrowRight className="w-4 h-4 text-[#0745F2] group-hover:translate-x-1 transition-transform" />
        </p>
      </div>
    </Link>
  );
}

export default function CareerDomainsSection() {
  const { courses, categories, isLoading } = usePublicCatalog();

  const domains = useMemo(() => {
    const counts = {};
    courses.forEach((c) => {
      const catName = c.category?.name;
      if (catName) {
        counts[catName] = (counts[catName] || 0) + 1;
      }
    });

    const mergedNames = Array.from(
      new Set([
        ...categories.map((c) => c.name),
        ...Object.keys(counts),
      ])
    ).sort((a, b) => (counts[b] || 0) - (counts[a] || 0));

    return mergedNames.slice(0, 5).map((name, idx) => {
      const theme = DOMAIN_CARD_THEMES[idx % DOMAIN_CARD_THEMES.length];
      const count = counts[name] || 0;
      return {
        title: name,
        coursesLabel:
          count > 0
            ? `${count} ${count === 1 ? "Published Course" : "Published Courses"}`
            : "Explore Category",
        icon: getCategoryIcon(name),
        ...theme,
      };
    });
  }, [categories, courses]);

  const topDomains = domains.slice(0, 2);
  const bottomDomains = domains.slice(2, 5);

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
              Explore Course Categories
            </h2>
            <p className="text-blue-100 text-sm sm:text-base mt-3 max-w-md leading-relaxed">
              Browse active learning tracks and academic streams managed directly in our course catalog.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {isLoading
              ? [1, 2].map((i) => (
                  <div
                    key={i}
                    className="min-h-[168px] rounded-2xl bg-white/15 animate-pulse"
                  />
                ))
              : topDomains.map((domain) => (
                  <DomainCard key={domain.title} domain={domain} />
                ))}
          </div>
        </div>

        {/* Bottom Row: Remaining Cards */}
        {(isLoading || bottomDomains.length > 0) && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {isLoading
              ? [1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="min-h-[168px] rounded-2xl bg-white/15 animate-pulse"
                  />
                ))
              : bottomDomains.map((domain) => (
                  <DomainCard key={domain.title} domain={domain} />
                ))}
          </div>
        )}
      </div>
    </section>
  );
}
