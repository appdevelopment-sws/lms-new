"use client";

import React from "react";
import Link from "next/link";
import {
  MapPin,
  Mail,
  Phone,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
} from "lucide-react";
import { usePlatformSettings } from "@/hooks/usePlatformSettings";
import { getMediaUrl } from "@/app/utils/getAssetsUrl";
import { brandName } from "@/app/contants";

const Footer = () => {
  const settings = usePlatformSettings();
  const displayBrand = settings.platformName || brandName;

  return (
    <footer className="relative bg-gradient-to-br from-[#021982] via-[#0428AE] to-[#031D8A] text-blue-100 border-t border-white/15 w-full overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:40px_40px]"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        {/* Top 4-Column Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-white/10 p-1.5 flex items-center justify-center border border-white/15">
                <img
                  src={
                    settings.branding?.logoUrl
                      ? getMediaUrl(settings.branding.logoUrl)
                      : "/images/logo.png"
                  }
                  alt={displayBrand}
                  className="w-full h-full object-contain brightness-0 invert"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/images/logo.png";
                  }}
                />
              </div>
              <div>
                <span className="font-[family-name:var(--font-display)] text-lg font-extrabold text-white block leading-none">
                  {displayBrand}
                </span>
                <span className="text-[11px] text-blue-300 font-medium">
                  Skill &amp; Career Institution
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-blue-100/85 leading-relaxed max-w-sm">
              Helping learners master in-demand tech, data, and digital marketing skills through mentor-led cohorts and hands-on project labs.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-2.5 pt-1">
              {settings.seo?.socialLinks?.facebook && (
                <a
                  href={settings.seo.socialLinks.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-[#1877F2] text-white flex items-center justify-center transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              )}
              {settings.seo?.socialLinks?.instagram && (
                <a
                  href={settings.seo.socialLinks.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-[#E4405F] text-white flex items-center justify-center transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              {settings.seo?.socialLinks?.youtube && (
                <a
                  href={settings.seo.socialLinks.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-[#FF0000] text-white flex items-center justify-center transition-colors"
                  aria-label="YouTube"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              )}
              {settings.seo?.socialLinks?.linkedin && (
                <a
                  href={settings.seo.socialLinks.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-[#0A66C2] text-white flex items-center justify-center transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Company */}
          <div className="md:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-blue-100/80">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/career" className="hover:text-white transition-colors">
                  Placements
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-white transition-colors">
                  Learning Centers
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Blog &amp; Guides
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Mentorship Programs */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Mentorship Programs
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-blue-100/80">
              <li>
                <Link href="/courses" className="hover:text-white transition-colors">
                  Data Analytics Cohort
                </Link>
              </li>
              <li>
                <Link href="/courses" className="hover:text-white transition-colors">
                  Digital Marketing with AI
                </Link>
              </li>
              <li>
                <Link href="/courses" className="hover:text-white transition-colors">
                  Full Stack Web Engineering
                </Link>
              </li>
              <li>
                <Link href="/courses" className="hover:text-white transition-colors">
                  Cyber Security &amp; VAPT
                </Link>
              </li>
              <li>
                <Link href="/courses" className="hover:text-white transition-colors">
                  UI/UX &amp; Product Design
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Reach Us */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Reach Us
            </h4>
            <div className="space-y-2.5 text-xs text-blue-100/85">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#FFE066] shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#FFE066] shrink-0" />
                <a
                  href={`tel:${settings.supportPhone.replace(/[^0-9+]/g, "")}`}
                  className="hover:text-white transition"
                >
                  {settings.supportPhone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#FFE066] shrink-0" />
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="hover:text-white transition"
                >
                  {settings.contactEmail}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-blue-200/80 gap-4">
          <p>
            © {new Date().getFullYear()} {displayBrand}. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/about" className="hover:text-white transition">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-white transition">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
