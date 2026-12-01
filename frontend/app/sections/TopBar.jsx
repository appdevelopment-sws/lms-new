"use client";

import React from "react";
import Link from "next/link";
import { Mail, Phone, Sparkles, ArrowRight } from "lucide-react";
import { usePlatformSettings } from "@/hooks/usePlatformSettings";

export default function TopBar() {
  const settings = usePlatformSettings();

  return (
    <div className="bg-[#0D133D] text-white text-xs border-b border-white/10 relative z-50 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Left: Live Cohort Announcement Pill */}
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#2563EB]/20 border border-[#60A5FA]/30 text-[#93C5FD] font-semibold text-[11px] shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
              New Cohort
            </span>
            <p className="truncate text-slate-200 font-medium text-[11px] sm:text-xs">
              {settings.announcement || "Admissions Open 2026–27 · Live Mentorship & Placement Support"}
            </p>
            <Link
              href="/admission"
              className="hidden lg:inline-flex items-center gap-1 text-[#FFB800] hover:text-amber-300 font-semibold text-[11px] shrink-0 transition-colors"
            >
              <span>Check Eligibility</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          {/* Right: Direct Contact & Quick Action */}
          <div className="flex items-center gap-4 sm:gap-5 shrink-0 ml-auto">
            {settings.contactEmail && (
              <a
                href={`mailto:${settings.contactEmail}`}
                className="hidden md:inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#60A5FA]" />
                <span className="text-[11px] font-medium">{settings.contactEmail}</span>
              </a>
            )}

            {settings.supportPhone && (
              <a
                href={`tel:${settings.supportPhone.replace(/[^0-9+]/g, "")}`}
                className="inline-flex items-center gap-1.5 text-slate-100 font-semibold hover:text-[#FFB800] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#FFB800]" />
                <span className="text-[11px] sm:text-xs">{settings.supportPhone}</span>
              </a>
            )}

            <Link
              href="/admission"
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FFB800] hover:bg-[#F59E0B] text-[#0B1120] font-bold text-[11px] transition-all shadow-sm"
            >
              <Sparkles className="w-3 h-3" />
              <span>Apply Now</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
