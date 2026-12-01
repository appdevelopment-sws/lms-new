"use client";

import React from "react";
import Link from "next/link";
import {
  MapPin,
  Mail,
  Phone,
  ArrowUpRight,
  GraduationCap,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
} from "lucide-react";
import { usePlatformSettings } from "@/hooks/usePlatformSettings";
import { getMediaUrl } from "@/app/utils/getAssetsUrl";

const Footer = () => {
  const settings = usePlatformSettings();

  return (
    <footer className="bg-[#0D133D] text-neutral-300 border-t-4 border-[#F59E0B] relative w-full">
      <div className="max-w-[1600px] w-full mx-auto px-4 sm:px-8 lg:px-12 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-10 w-10 rounded-lg bg-white/10 p-1.5 flex items-center justify-center">
                <img
                  src={
                    settings.branding?.logoUrl
                      ? getMediaUrl(settings.branding.logoUrl)
                      : "/images/logo.png"
                  }
                  alt={settings.platformName}
                  className="w-full h-full object-contain brightness-0 invert"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/images/logo.png";
                  }}
                />
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight text-white block">
                  {settings.platformName}
                </span>
                <span className="text-xs text-[#F59E0B] font-semibold tracking-wide">
                  {settings.tagline}
                </span>
              </div>
            </div>

            <p className="text-sm text-neutral-300 leading-relaxed max-w-sm mb-6">
              Dedicated to academic brilliance, industry-aligned practical pedagogy, and top-tier placements. Empowering youth with degrees and competitive excellence.
            </p>

            {/* Address & Direct Contacts */}
            <div className="text-xs space-y-2.5 text-neutral-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <a
                  href={`tel:${settings.supportPhone.replace(/[^0-9+]/g, "")}`}
                  className="hover:text-white transition"
                >
                  {settings.supportPhone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="hover:text-white transition"
                >
                  {settings.contactEmail}
                </a>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 mt-6">
              {settings.seo?.socialLinks?.facebook && (
                <a
                  href={settings.seo.socialLinks.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#1877F2] text-white flex items-center justify-center transition-colors"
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
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#E4405F] text-white flex items-center justify-center transition-colors"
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
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#FF0000] text-white flex items-center justify-center transition-colors"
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
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#0A66C2] text-white flex items-center justify-center transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Academic Programs */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#F59E0B] mb-5">
              Popular Programs
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/courses" className="hover:text-white transition-colors">
                  BCA (Bachelor of Computer Application)
                </Link>
              </li>
              <li>
                <Link href="/courses" className="hover:text-white transition-colors">
                  BBA / BBM (Business Administration)
                </Link>
              </li>
              <li>
                <Link href="/courses" className="hover:text-white transition-colors">
                  Pre-Medical / NEET Target
                </Link>
              </li>
              <li>
                <Link href="/courses" className="hover:text-white transition-colors">
                  Pre-Engineering / JEE Main &amp; Adv.
                </Link>
              </li>
              <li>
                <Link href="/courses" className="hover:text-white transition-colors">
                  Foundation (Classes 8th–10th)
                </Link>
              </li>
              <li>
                <Link href="/courses" className="hover:text-white transition-colors">
                  Digital Coding &amp; Web Technologies
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#F59E0B] mb-5">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-white transition-colors">
                  Campus &amp; Labs
                </Link>
              </li>
              <li>
                <Link href="/admission" className="hover:text-white transition-colors">
                  Admission 2026
                </Link>
              </li>
              <li>
                <Link href="/career" className="hover:text-white transition-colors">
                  Placements
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Admissions / Helpline Box */}
          <div className="md:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#F59E0B] mb-5">
              Admissions Open
            </h4>
            <p className="text-xs text-neutral-300 mb-4 leading-relaxed">
              Batch 2026–27 registrations are ongoing. Secure your scholarship test slot today.
            </p>
            <Link
              href="/admission"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#FFB800] hover:bg-[#F59E0B] text-[#0D133D] text-xs font-black uppercase tracking-wider transition shadow"
            >
              <span>Apply Online</span>
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-400 gap-4">
          <p>© {new Date().getFullYear()} {settings.platformName}. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/about" className="hover:text-white transition">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-white transition">Terms &amp; Conditions</Link>
            <Link href="/contact" className="hover:text-white transition">Contact Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
