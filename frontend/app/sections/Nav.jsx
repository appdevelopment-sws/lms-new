"use client";

import { Menu, X, ArrowUpRight, GraduationCap } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import TopBar from "./TopBar";
import { usePlatformSettings } from "@/hooks/usePlatformSettings";
import { getMediaUrl } from "@/app/utils/getAssetsUrl";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const settings = usePlatformSettings();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 15);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClick = () => setOpen(false);
    if (open) document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [open]);

  const links = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Courses", path: "/courses" },
    { name: "Infrastructure", path: "/gallery" },
    { name: "Placement", path: "/career" },
    { name: "Gallery", path: "/gallery" },
    { name: "Admission", path: "/admission" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <div className="fixed top-0 left-0 right-0 z-50 shadow-sm transition-all duration-300 w-full bg-white">
      {/* Top Bar with Address, Phone, Email */}
      <TopBar />

      {/* Main Navbar - Expansive Full Width */}
      <nav
        className={`w-full transition-all duration-300 border-b border-neutral-200/90 ${
          scrolled ? "py-2 shadow-md" : "py-3"
        }`}
      >
        <div className="w-full px-4 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Brand Logo & Name (as in Reference Image 1) */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-[#0D133D] to-[#1E2768] p-1.5 flex items-center justify-center shadow-md transition-transform duration-300 group-hover:scale-105">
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
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl font-black tracking-tight text-[#0D133D] transition-colors leading-tight">
                {settings.platformName}
              </span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="inline-flex items-center px-1.5 py-0.2 rounded text-[10px] font-black uppercase tracking-wider bg-[#FFC107] text-[#0D133D] border border-[#F59E0B]">
                  <GraduationCap className="w-2.5 h-2.5 mr-0.5" />
                  AICTE Approved
                </span>
                <span className="text-[10px] text-neutral-500 font-semibold hidden md:inline">
                  Affiliated &amp; Accredited
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden xl:flex items-center gap-1.5 2xl:gap-2">
            {links.map((item) => {
              const active = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`text-[13px] font-bold tracking-wide px-3.5 py-1.5 rounded-md transition-all duration-200 ${
                    active
                      ? "bg-[#0D133D] text-[#FFB800] shadow-sm"
                      : "text-[#0D133D] hover:bg-[#0D133D]/10 hover:text-[#0D133D]"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <Link
              href="/user/login"
              className="text-xs font-bold text-[#0D133D] hover:bg-neutral-100 px-3.5 py-2 rounded-md border border-[#0D133D]/25 transition-colors"
            >
              Student Portal
            </Link>

            <Link
              href="/admission"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#FFC107] hover:bg-[#F59E0B] text-[#0D133D] text-xs font-black uppercase tracking-wider transition-all duration-300 shadow-md hover:scale-105"
            >
              <span>Apply 2026</span>
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setOpen(!open);
            }}
            className="xl:hidden p-2 rounded-lg text-[#0D133D] hover:bg-neutral-100 transition"
            aria-label="Toggle Menu"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {open && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="xl:hidden bg-white border-t border-neutral-200 px-6 py-6 shadow-2xl"
          >
            <div className="flex flex-col space-y-2.5">
              {links.map((item) => {
                const active = pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    onClick={() => setOpen(false)}
                    className={`text-sm font-bold py-2 px-3 rounded-md transition-colors ${
                      active
                        ? "bg-[#0D133D] text-[#FFB800]"
                        : "text-[#0D133D] hover:bg-neutral-100"
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}

              <div className="pt-4 mt-2 border-t border-neutral-100 flex flex-col gap-2.5">
                <Link
                  href="/admission"
                  onClick={() => setOpen(false)}
                  className="w-full text-center py-2.5 rounded-md bg-[#FFC107] text-[#0D133D] text-xs font-black uppercase tracking-wider shadow"
                >
                  Apply for Admission 2026
                </Link>
                <Link
                  href="/user/login"
                  onClick={() => setOpen(false)}
                  className="w-full text-center py-2.5 rounded-md border border-neutral-300 text-[#0D133D] text-xs font-bold"
                >
                  Student Portal Login
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
};

export default Navbar;
