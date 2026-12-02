"use client";

import React from "react";
import { MapPin, Phone, Mail, Globe } from "lucide-react";
import { usePlatformSettings } from "@/hooks/usePlatformSettings";

export default function TopBar() {
  const settings = usePlatformSettings();
  const locationText = settings.address || "Patna, Bihar";
  const phoneText = settings.supportPhone || "+91 87092 45678";
  const emailText = settings.contactEmail || "info@pramilacademy.com";
  const websiteText = settings.website || "www.pramilacademy.com";

  return (
    <div className="relative z-50 w-full bg-[#0B1136] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 text-xs">
          {/* Left: Location, Phone, Email, Website */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5 text-slate-200">
              <MapPin className="w-3.5 h-3.5 text-white shrink-0" />
              <span>{locationText}</span>
            </span>

            <a
              href={`tel:${phoneText.replace(/[^0-9+]/g, "")}`}
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-white shrink-0" />
              <span>{phoneText}</span>
            </a>

            <a
              href={`mailto:${emailText}`}
              className="hidden sm:inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-white shrink-0" />
              <span>{emailText}</span>
            </a>

            <a
              href={`https://${websiteText.replace(/^https?:\/\//, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-white shrink-0" />
              <span>{websiteText}</span>
            </a>
          </div>

          {/* Right: Follow Us + Social Icons */}
          <div className="flex items-center gap-2.5 ml-auto">
            <span className="text-slate-300 font-medium hidden sm:inline">
              Follow Us :
            </span>
            <span aria-hidden="true" className="hidden sm:inline-block h-3.5 w-px bg-white/30" />
            <div className="flex items-center gap-1.5">
              <a
                href={settings.socialLinks?.youtube || "https://youtube.com"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-6 h-6 rounded bg-[#FF0000] text-white flex items-center justify-center text-[10px] font-bold hover:opacity-90 transition"
              >
                ▶
              </a>
              <a
                href={settings.socialLinks?.linkedin || "https://linkedin.com"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-6 h-6 rounded bg-[#0A66C2] text-white flex items-center justify-center text-[11px] font-extrabold hover:opacity-90 transition"
              >
                in
              </a>
              <a
                href={settings.socialLinks?.instagram || "https://instagram.com"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-6 h-6 rounded bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white flex items-center justify-center text-[10px] font-bold hover:opacity-90 transition"
              >
                IG
              </a>
              <a
                href={settings.socialLinks?.facebook || "https://facebook.com"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-6 h-6 rounded bg-[#1877F2] text-white flex items-center justify-center text-[11px] font-extrabold hover:opacity-90 transition"
              >
                f
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
