"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  User,
  Menu,
  X,
  GraduationCap,
  PlayCircle,
  LogOut,
  ChevronDown,
  Compass,
  Sparkles,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "@/lib/store/features/authSlice";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getMediaUrl } from "@/app/utils/getAssetsUrl";
import { useTranslation } from "@/contexts/TranslationContext";
import LanguageSelector from "./LanguageSelector";
import { brandName } from "@/app/contants";

const UserNavbar = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const pathname = usePathname();
  const { user } = useSelector((state) => state.auth);
  const { settings } = useSelector((state) => state.appSettings);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef(null);

  const handleLogout = () => {
    setIsProfileOpen(false);
    dispatch(logout());
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsProfileOpen(false);
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const navLinks = [
    {
      href: "/user/dashboard",
      label: t("Explore Courses"),
      icon: PlayCircle,
      active: pathname === "/user/dashboard" || pathname?.startsWith("/user/courses"),
    },
    {
      href: "/user/mycourses",
      label: t("My Courses"),
      icon: BookOpen,
      active: pathname?.startsWith("/user/mycourses"),
    },
    {
      href: "/courses",
      label: t("All Programs"),
      icon: Compass,
      active: pathname === "/courses",
    },
  ];

  const displayBrand = settings?.platformName || brandName;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo and Brand */}
          <Link
            href="/"
            className="flex items-center gap-3 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0745F2] rounded-xl"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0D133D] to-[#0745F2] text-[#FFB800] flex items-center justify-center shadow-md shadow-blue-900/15 group-hover:scale-105 transition-transform">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-[#0D133D] text-lg font-extrabold tracking-tight leading-none">
                {displayBrand}
              </span>
              <span className="text-[11px] font-semibold text-slate-500 mt-0.5 flex items-center gap-1">
                <Sparkles className="h-3 w-3 text-[#F59E0B]" />
                Student Portal
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Student navigation" className="hidden md:flex items-center gap-1.5">
            {navLinks.map(({ href, label, icon: Icon, active }) => (
              <Link
                key={href}
                href={href}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  active
                    ? "bg-[#0D133D] text-white shadow-sm"
                    : "text-slate-600 hover:text-[#0D133D] hover:bg-slate-100"
                }`}
              >
                <Icon className={`h-4 w-4 ${active ? "text-[#FFB800]" : "text-slate-400"}`} />
                <span>{label}</span>
              </Link>
            ))}
          </nav>

          {/* Right side items */}
          <div className="flex items-center gap-3">
            <LanguageSelector />

            {/* Profile Dropdown */}
            <div className="relative" ref={profileRef}>
              <button
                type="button"
                onClick={() => setIsProfileOpen((prev) => !prev)}
                aria-expanded={isProfileOpen}
                aria-haspopup="menu"
                className="flex items-center gap-2.5 pl-1.5 pr-2.5 py-1 rounded-full border border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 transition-all duration-200"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-[#0745F2] to-[#0D133D] rounded-full flex items-center justify-center overflow-hidden text-white text-xs font-bold">
                  {user?.profileImage ? (
                    <img
                      src={getMediaUrl(user.profileImage)}
                      className="w-full h-full object-cover"
                      alt={user?.name || "User"}
                    />
                  ) : user?.name ? (
                    user.name.charAt(0).toUpperCase()
                  ) : (
                    <User className="h-4 w-4 text-white" />
                  )}
                </div>
                <span className="hidden sm:block text-sm font-semibold text-[#0D133D] max-w-[120px] truncate">
                  {user?.name || t("Student")}
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                    isProfileOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isProfileOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-60 bg-white rounded-2xl shadow-xl border border-slate-200/90 py-2 z-50"
                >
                  <div className="px-4 py-3 border-b border-slate-100">
                    <span className="block text-sm font-bold text-[#0D133D] truncate">
                      {user?.name || t("User")}
                    </span>
                    <span className="block text-xs text-slate-500 truncate mt-0.5">
                      {user?.email}
                    </span>
                  </div>
                  <div className="p-1.5 space-y-0.5">
                    <Link
                      href="/user/profile"
                      onClick={() => setIsProfileOpen(false)}
                      role="menuitem"
                      className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-[#0D133D] transition-colors"
                    >
                      <User className="h-4 w-4 text-slate-400" />
                      {t("Profile")}
                    </Link>
                    <Link
                      href="/user/mycourses"
                      onClick={() => setIsProfileOpen(false)}
                      role="menuitem"
                      className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-[#0D133D] transition-colors"
                    >
                      <BookOpen className="h-4 w-4 text-slate-400" />
                      {t("My Courses")}
                    </Link>
                  </div>
                  <div className="border-t border-slate-100 mt-1 pt-1.5 px-1.5">
                    <button
                      type="button"
                      onClick={handleLogout}
                      role="menuitem"
                      className="flex w-full items-center gap-3 px-3 py-2 rounded-xl text-left text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <LogOut className="h-4 w-4 text-red-500" />
                      {t("Logout")}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={isMenuOpen}
              className="md:hidden p-2 text-slate-600 hover:text-[#0D133D] hover:bg-slate-100 rounded-xl transition-colors"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-white border-t border-slate-200 px-4 py-3 space-y-1.5"
        >
          {navLinks.map(({ href, label, icon: Icon, active }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setIsMenuOpen(false)}
              className={`flex items-center gap-3 w-full px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                active
                  ? "bg-[#0D133D] text-white"
                  : "text-slate-700 hover:bg-slate-100 hover:text-[#0D133D]"
              }`}
            >
              <Icon className={`h-4 w-4 ${active ? "text-[#FFB800]" : "text-slate-400"}`} />
              <span>{label}</span>
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
};

export default UserNavbar;
