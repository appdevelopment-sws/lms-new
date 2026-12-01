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

const Navbar = () => {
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
    if (open || programsOpen) {
      document.addEventListener("click", closeAll);
    }
    return () => document.removeEventListener("click", closeAll);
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
      ? "bg-[#031D8A]/95 backdrop-blur-md shadow-lg border-b border-white/15"
      : "bg-[#031D8A] border-b border-white/15"
    : "bg-[#031D8A] shadow-md border-b border-white/15";

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${navBg}`}>
      <nav
        aria-label="Primary Navigation"
className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4"      >
        {/* Brand Logo */}
        {/* Brand Logo */}
<Link href="/" className="flex items-center gap-2.5 group shrink-0 relative">
  <div className="absolute left-0 top-1/2 -translate-y-1/2 z-10 h-24 w-24 rounded-xl p-1.5 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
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

  {/* Spacer reserves horizontal space, not logo height */}
  <div className="w-32 shrink-0" />

  <div className="flex flex-col">
    <span className="font-[family-name:var(--font-display)] text-base sm:text-lg font-extrabold tracking-tight text-white leading-none">
      {displayBrand}
    </span>
    <span className="text-[10px] font-medium text-blue-200 tracking-wide mt-0.5">
      Skill &amp; Career Institution
    </span>
  </div>
</Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1.5">
          {/* Online Programs Dropdown Pill */}
          <div className="relative" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setProgramsOpen((prev) => !prev)}
              aria-expanded={programsOpen}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/30 bg-white/10 hover:bg-white/15 text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              <span>Online Programs</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  programsOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {programsOpen && (
              <div className="absolute left-0 top-full mt-3 w-[480px] rounded-2xl bg-white border border-slate-200 shadow-2xl p-3 grid grid-cols-2 gap-2 z-50">
                {ONLINE_PROGRAMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.title}
                      href={item.href}
                      onClick={() => setProgramsOpen(false)}
                      className="flex items-start gap-3 p-3 rounded-xl hover:bg-blue-50/70 transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#0745F2] flex items-center justify-center shrink-0 group-hover:bg-[#0745F2] group-hover:text-white transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#0F172A] leading-snug">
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
                  className="col-span-2 mt-1 py-2 px-3 rounded-xl bg-slate-50 hover:bg-blue-50 text-center text-xs font-bold text-[#0745F2] flex items-center justify-center gap-1.5 transition-colors"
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
                className={`px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                  active
                    ? "text-white bg-white/15 font-semibold"
                    : "text-blue-100 hover:text-white hover:bg-white/10"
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
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-white/40 bg-white/5 hover:bg-white hover:text-[#031D8A] text-white text-xs sm:text-sm font-semibold transition-all"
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
          className="lg:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
          aria-label="Toggle Menu"
          aria-expanded={open}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {open && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="lg:hidden bg-[#031D8A] border-t border-white/15 px-4 py-5 shadow-2xl"
        >
          <div className="flex flex-col space-y-1.5">
            <Link
              href="/courses"
              onClick={() => setOpen(false)}
              className="px-3 py-2.5 rounded-lg bg-white/15 text-white text-sm font-semibold"
            >
              Online Programs
            </Link>
            {links.map((item) => (
              <Link
                key={item.name}
                href={item.path}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-lg text-blue-100 hover:text-white hover:bg-white/10 text-sm font-medium"
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-3 mt-2 border-t border-white/15 flex flex-col gap-2">
              <Link
                href="/user/login"
                onClick={() => setOpen(false)}
                className="w-full text-center py-2.5 rounded-lg bg-white text-[#031D8A] text-sm font-bold"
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
