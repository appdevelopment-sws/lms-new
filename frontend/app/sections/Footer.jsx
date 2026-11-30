import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { brandName } from "../contants";

const Footer = () => {
  return (
    <footer className="bg-[#090B0C] text-neutral-400 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-8 w-8 rounded-lg bg-white/10 p-1.5 flex items-center justify-center">
                <img
                  src="/images/logo.png"
                  alt={brandName}
                  className="w-full h-full object-contain brightness-0 invert"
                />
              </div>
              <span className="text-lg font-semibold tracking-tight text-white">
                {brandName}
              </span>
            </div>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm mb-8">
              An academic institution dedicated to clarity, discipline, and enduring intellectual growth across Foundation, Board, NEET, and JEE pathways since 1999.
            </p>
            <div className="text-xs space-y-1.5 text-neutral-500 font-mono">
              <p>PATNA · GAYA · MUZAFFARPUR · BHAGALPUR · DELHI NCR</p>
              <p>HELPLINE: +91 98765 11111</p>
              <p>admissions@Pramilacademy.com</p>
            </div>
          </div>

          {/* Programs */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-5">
              Programs
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/courses" className="hover:text-white transition-colors">
                  Foundation (6th – 8th)
                </Link>
              </li>
              <li>
                <Link href="/courses" className="hover:text-white transition-colors">
                  Secondary Boards (9th – 10th)
                </Link>
              </li>
              <li>
                <Link href="/courses" className="hover:text-white transition-colors">
                  Pre-Medical / NEET
                </Link>
              </li>
              <li>
                <Link href="/courses" className="hover:text-white transition-colors">
                  Pre-Engineering / JEE
                </Link>
              </li>
              <li>
                <Link href="/courses" className="hover:text-white transition-colors">
                  Digital & Coding LMS
                </Link>
              </li>
            </ul>
          </div>

          {/* Institution */}
          <div className="md:col-span-2">
            <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-5">
              Institution
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-white transition-colors">
                  Campus Life
                </Link>
              </li>
              {/* <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Journal
                </Link>
              </li> */}
              <li>
                <Link href="/career" className="hover:text-white transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Admissions */}
          <div className="md:col-span-2">
            <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-5">
              Portal
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/admission"
                  className="text-white inline-flex items-center gap-1 hover:text-[#46B7C3] transition-colors"
                >
                  <span>Apply 2026</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
              <li>
                <Link href="/user/login" className="hover:text-white transition-colors">
                  Student Login
                </Link>
              </li>
              <li>
                <Link href="/admission" className="hover:text-white transition-colors">
                  VSAT Scholarship
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-600 gap-4">
          <p>
            &copy; {new Date().getFullYear()} {brandName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-neutral-300 transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-neutral-300 transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
