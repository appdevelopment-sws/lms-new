"use client";

import React from "react";
import Link from "next/link";
import { Mail, Phone, ArrowRight } from "lucide-react";
import { usePlatformSettings } from "@/hooks/usePlatformSettings";

export default function TopBar() {
  const settings = usePlatformSettings();

  return (
    <div className="relative z-50 w-full bg-[#0745F2] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          {/* Left: Live Cohort Announcement */}
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#0745F2]/30 border border-[#60A5FA]/35 text-blue-200 font-semibold text-[11px] shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Admissions Open</span>
            </span>
            <p className="truncate text-slate-200 font-medium text-[11px] sm:text-xs">
              {settings.announcement ||
                "Admissions Open 2026–27 · Live Mentorship & Placement Support"}
            </p>
            <Link
              href="/admission"
              className="hidden lg:inline-flex items-center gap-1 text-[#FFE066] hover:text-amber-200 font-semibold text-[11px] shrink-0 transition-colors"
            >
              <span>Check Eligibility</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          {/* Right: Direct Support Contacts */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0 ml-auto text-[11px]">
            {settings.contactEmail && (
              <a
                href={`mailto:${settings.contactEmail}`}
                className="hidden md:inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-blue-300" />
                <span className="font-medium">{settings.contactEmail}</span>
              </a>
            )}

            {settings.contactEmail && settings.supportPhone && (
              <span aria-hidden="true" className="hidden md:inline-block h-3 w-px bg-white/20" />
            )}

            {settings.supportPhone && (
              <a
                href={`tel:${settings.supportPhone.replace(/[^0-9+]/g, "")}`}
                className="inline-flex items-center gap-1.5 text-white font-semibold hover:text-[#FFE066] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#FFB800]" />
                <span>{settings.supportPhone}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
