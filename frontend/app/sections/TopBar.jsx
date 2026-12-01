"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Mail, Phone, Sparkles } from "lucide-react";
import { usePlatformSettings } from "@/hooks/usePlatformSettings";

export default function TopBar() {
  const settings = usePlatformSettings();

  return (
    <div className="bg-[#0D133D] text-white text-xs border-b border-white/10 relative z-50 w-full">
      <div className="w-full px-4 sm:px-8 lg:px-12 py-2">
        <div className="flex flex-col md:flex-row items-center justify-between gap-2 md:gap-0">
          {/* Left: Address / Campus Location */}
          <div className="flex items-center gap-2 text-white/90 truncate max-w-2xl">
            <MapPin className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
            <span className="truncate font-medium tracking-wide text-[11px] sm:text-xs">
              {settings.address}
            </span>
          </div>

          {/* Right: Contact Email, Phone & Apply Now */}
          <div className="flex items-center gap-4 sm:gap-7 shrink-0">
            {settings.contactEmail && (
              <a
                href={`mailto:${settings.contactEmail}`}
                className="hidden sm:inline-flex items-center gap-1.5 text-white/90 hover:text-[#F59E0B] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span className="text-[11px] sm:text-xs font-medium">{settings.contactEmail}</span>
              </a>
            )}

            {settings.supportPhone && (
              <a
                href={`tel:${settings.supportPhone.replace(/[^0-9+]/g, "")}`}
                className="inline-flex items-center gap-1.5 text-white font-semibold hover:text-[#F59E0B] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span className="text-[11px] sm:text-xs">{settings.supportPhone}</span>
              </a>
            )}

            <Link
              href="/admission"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-md bg-[#FFB800] hover:bg-[#F59E0B] text-[#0D133D] font-extrabold text-[11px] uppercase tracking-wider transition-all shadow-sm hover:scale-105"
            >
              <Sparkles className="w-3 h-3 text-[#0D133D]" />
              <span>Apply Now</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
