"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ChevronDown,
  Code2,
  BarChart3,
  Megaphone,
  ShieldCheck,
  Sparkles,
  LogIn,
} from "lucide-react";
import { usePlatformSettings } from "@/hooks/usePlatformSettings";
import { getMediaUrl } from "@/app/utils/getAssetsUrl";
import { brandName } from "@/app/contants";

const ONLINE_PROGRAMS = [
  {
    title: "Data Analytics & GenAI",
    subtitle: "Python, SQL, Power BI & Live Case Studies",
    href: "/courses",
    icon: BarChart3,
  },
  {
    title: "Full Stack Development",
    subtitle: "MERN, Next.js, System Design & Cloud",
    href: "/courses",
    icon: Code2,
  },
  {
    title: "Digital Growth & Performance",
    subtitle: "SEO, Paid Media, Automation & AI Tools",
    href: "/courses",
    icon: Megaphone,
  },
  {
    title: "Cyber Security & Ethical Hacking",
    subtitle: "Network Defense, VAPT & Cloud Security",
    href: "/courses",
    icon: ShieldCheck,
  },
];

const Navbar = ({ sticky = false }) => {
  const [open, setOpen] = useState(false);
  const [programsOpen, setProgramsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const settings = usePlatformSettings();
  const displayBrand = settings.platformName || brandName;
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const closeAll = () => {
      setOpen(false);
      setProgramsOpen(false);
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeAll();
    };
    if (open || programsOpen) {
      document.addEventListener("click", closeAll);
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("click", closeAll);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, programsOpen]);

  const links = [
    { name: "On Campus", path: "/gallery" },
    { name: "Masterclasses", path: "/#masterclasses" },
    { name: "Free Resources", path: "/blog" },
    { name: "Placements", path: "/career" },
    { name: "Contact", path: "/contact" },
  ];

  const navBg = isHome
    ? scrolled
      ? "bg-white/92 backdrop-blur-xl shadow-[0_8px_30px_rgba(13,19,61,0.08)] border-b border-slate-200/90"
      : "bg-white/95 backdrop-blur-md shadow-[0_1px_3px_rgba(13,19,61,0.04)] border-b border-slate-200/80"
    : scrolled
      ? "bg-white/92 backdrop-blur-xl shadow-[0_8px_30px_rgba(13,19,61,0.08)] border-b border-slate-200/90"
      : "bg-white/95 backdrop-blur-md shadow-[0_2px_10px_rgba(13,19,61,0.05)] border-b border-slate-200/80";

  return (
    <header
      className={`${
        sticky ? "sticky top-0" : "fixed top-0 left-0 right-0"
      } z-50 w-full transition-all duration-300 ${navBg}`}
    >
      <nav
        aria-label="Primary Navigation"
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4"
      >
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="h-11 w-11 rounded-xl overflow-hidden bg-[#0D133D] p-1 shadow-sm ring-1 ring-slate-200/80 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
            <img
              src={
                settings.branding?.logoUrl
                  ? getMediaUrl(settings.branding.logoUrl)
                  : "/images/logo.png"
              }
              alt={displayBrand}
              className="w-full h-full object-contain"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "/images/logo.png";
              }}
            />
          </div>

          <div className="flex flex-col">
            <span className="font-[family-name:var(--font-display)] text-base sm:text-lg font-extrabold tracking-tight text-[#0D133D] leading-none">
              {displayBrand}
            </span>
            <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-[0.08em] mt-1">
              Skill &amp; Career Institution
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">
          {/* Online Programs Dropdown Pill */}
          <div className="relative mr-1" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setProgramsOpen((prev) => !prev)}
              aria-expanded={programsOpen}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-all duration-200 ${
                programsOpen
                  ? "bg-[#0745F2] text-white border-[#0745F2] shadow-md shadow-blue-600/20"
                  : "bg-slate-50/90 hover:bg-[#0745F2]/[0.07] text-[#0D133D] hover:text-[#0745F2] border-slate-200/90 hover:border-[#0745F2]/30"
              }`}
            >
              <span>Online Programs</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  programsOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {programsOpen && (
              <div className="absolute left-0 top-full mt-3 w-[490px] rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200/90 shadow-[0_20px_50px_rgba(13,19,61,0.12)] p-3 grid grid-cols-2 gap-2 z-50">
                {ONLINE_PROGRAMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.title}
                      href={item.href}
                      onClick={() => setProgramsOpen(false)}
                      className="flex items-start gap-3 p-3 rounded-xl border border-transparent hover:border-slate-200/70 hover:bg-slate-50/90 transition-all group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#0745F2]/10 text-[#0745F2] flex items-center justify-center shrink-0 group-hover:bg-[#0745F2] group-hover:text-white transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#0D133D] leading-snug">
                          {item.title}
                        </p>
                        <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                          {item.subtitle}
                        </p>
                      </div>
                    </Link>
                  );
                })}
                <Link
                  href="/courses"
                  onClick={() => setProgramsOpen(false)}
                  className="col-span-2 mt-1 py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-[#0745F2]/10 border border-slate-200/70 hover:border-[#0745F2]/25 text-center text-xs font-bold text-[#0745F2] flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>View All Cohort Programs</span>
                </Link>
              </div>
            )}
          </div>

          {links.map((item) => {
            const active = pathname === item.path;
            return (
              <Link
                key={item.name}
                href={item.path}
                aria-current={active ? "page" : undefined}
                className={`px-3.5 py-2 rounded-xl text-[13.5px] tracking-[-0.01em] transition-all duration-150 ${
                  active
                    ? "text-[#0745F2] bg-[#0745F2]/[0.08] font-semibold"
                    : "text-slate-600 hover:text-[#0D133D] hover:bg-slate-100/80 font-medium"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* Right Action */}
        <div className="hidden sm:flex items-center gap-2.5 shrink-0">
          <Link
            href="/user/login"
            className="inline-flex items-center gap-1.5 px-4.5 py-2 rounded-xl bg-[#0D133D] hover:bg-[#0745F2] text-white text-xs sm:text-sm font-semibold shadow-sm shadow-[#0D133D]/15 hover:shadow-md hover:shadow-[#0745F2]/25 hover:-translate-y-0.5 transition-all duration-200"
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>Login</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setOpen((prev) => !prev);
          }}
          className="lg:hidden p-2 rounded-xl text-[#0D133D] hover:bg-slate-100 border border-slate-200/80 transition-colors"
          aria-label="Toggle Menu"
          aria-expanded={open}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {open && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="lg:hidden bg-white/98 backdrop-blur-xl border-t border-slate-200/80 px-4 py-5 shadow-[0_20px_40px_rgba(13,19,61,0.12)]"
        >
          <div className="flex flex-col space-y-1.5">
            <Link
              href="/courses"
              onClick={() => setOpen(false)}
              className="px-3.5 py-2.5 rounded-xl bg-[#0745F2]/[0.07] border border-[#0745F2]/15 text-[#0745F2] text-sm font-semibold"
            >
              Online Programs
            </Link>
            {links.map((item) => {
              const active = pathname === item.path;
              return (
                <Link
                  key={item.name}
                  href={item.path}
                  onClick={() => setOpen(false)}
                  className={`px-3.5 py-2.5 rounded-xl text-sm transition-colors ${
                    active
                      ? "bg-slate-100 text-[#0745F2] font-semibold"
                      : "text-slate-700 hover:text-[#0D133D] hover:bg-slate-100/80 font-medium"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
            <div className="pt-3 mt-2 border-t border-slate-200/80 flex flex-col gap-2">
              <Link
                href="/user/login"
                onClick={() => setOpen(false)}
                className="w-full text-center py-2.5 rounded-xl bg-[#0D133D] hover:bg-[#0745F2] text-white text-sm font-semibold shadow-sm transition-colors"
              >
                Student Login
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
