"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import {
  Menu,
  X,
  ChevronDown,
  Sparkles,
  LogIn,
  LayoutDashboard,
  ArrowRight,
  Phone,
  BookOpen,
} from "lucide-react";
import { getUserDetails } from "@/lib/store/features/authSlice";
import { usePlatformSettings } from "@/hooks/usePlatformSettings";
import {  
  usePublicCatalog,
  getCategoryIcon,
  formatCoursePrice,
} from "@/hooks/usePublicCatalog";
import { getMediaUrl } from "@/app/utils/getAssetsUrl";
import { brandName } from "@/app/contants";

const Navbar = ({ sticky = false }) => {
  const [open, setOpen] = useState(false);
  const [programsOpen, setProgramsOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const hoverTimerRef = useRef(null);
  const coursesHoverTimerRef = useRef(null);
  const pathname = usePathname();
  const dispatch = useDispatch();
  const { isAuthenticated, user, status } = useSelector((state) => state.auth);
  const settings = usePlatformSettings();
  const { courses, categories, isLoading: catalogLoading } = usePublicCatalog();
  const displayBrand = settings.platformName || brandName;

  const dashboardPaths = {
    admin: "/admin/dashboard",
    instructor: "/instructor/dashboard",
    user: "/user/dashboard",
  };
  const dashboardHref = dashboardPaths[user?.role?.name] || "/user/dashboard";

  useEffect(() => {
    if (!isAuthenticated && !user && status === "idle") {
      dispatch(getUserDetails());
    }
  }, [dispatch, isAuthenticated, user, status]);

  const navPrograms =
    courses.length > 0
      ? courses.slice(0, 4).map((c) => ({
          id: c._id,
          title: c.title,
          subtitle: `${c.category?.name || "Program"} · ${formatCoursePrice(c)}`,
          href: `/courses/${c._id}`,
          icon: getCategoryIcon(c.category?.name || c.title),
        }))
      : categories.slice(0, 4).map((cat) => ({
          id: cat._id || cat.name,
          title: cat.name,
          subtitle: cat.description || "Explore courses in this category",
          href: `/courses?category=${encodeURIComponent(cat.name)}`,
          icon: getCategoryIcon(cat.name),
        }));

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const closeAll = () => {
      setOpen(false);
      setProgramsOpen(false);
      setCoursesOpen(false);
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeAll();
    };
    if (open || programsOpen || coursesOpen) {
      document.addEventListener("click", closeAll);
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("click", closeAll);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, programsOpen, coursesOpen]);

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
      if (coursesHoverTimerRef.current) clearTimeout(coursesHoverTimerRef.current);
    };
  }, []);

  const openProgramsHover = () => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    setCoursesOpen(false);
    setProgramsOpen(true);
  };

  const closeProgramsHover = () => {
    hoverTimerRef.current = setTimeout(() => {
      setProgramsOpen(false);
    }, 140);
  };

  const openCoursesHover = () => {
    if (coursesHoverTimerRef.current) clearTimeout(coursesHoverTimerRef.current);
    setProgramsOpen(false);
    setCoursesOpen(true);
  };

  const closeCoursesHover = () => {
    coursesHoverTimerRef.current = setTimeout(() => {
      setCoursesOpen(false);
    }, 140);
  };

  const links = [
    // { name: "Placement", path: "/career" },    
     { name: "Gallery", path: "/gallery" }, 
     
     {name: "About Us", path: "/about" },
         { name: "Blogs", path: "/blogs" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <header
      className={`${
        sticky ? "sticky top-0" : "fixed top-0 left-0 right-0"
      } z-50 w-full transition-all duration-300 border-b ${
        scrolled
          ? "bg-white/92 backdrop-blur-xl border-slate-200/90 shadow-[0_12px_36px_-12px_rgba(13,19,61,0.14)]"
          : "bg-white/98 backdrop-blur-md border-slate-200/80 shadow-[0_2px_10px_rgba(13,19,61,0.04)]"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className={`relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 transition-all duration-300 ${
          scrolled ? "py-2.5" : "py-3"
        }`}
      >
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-xl overflow-hidden bg-[#09123B] p-1 shadow-sm ring-1 ring-[#09123B]/10 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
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
            <span className="font-[family-name:var(--font-display)] text-base sm:text-[18px] font-extrabold tracking-tight text-primary leading-none">
              {displayBrand}
            </span>
            <span className="text-[10px] font-semibold text-indigo-700 tracking-wide mt-1">
              Learn • Practice • Build Career
            </span>
          </div>
        </Link>

        {/* Clean Horizontal Navigation (Desktop) */}
        <div className="hidden lg:flex items-center gap-6">
          <Link
            href="/"
            className={`relative py-1 text-sm font-semibold transition-colors ${
              pathname === "/"
                ? "text-primary"
                : "text-[#0D133D] hover:text-primary"
            }`}
          >
            <span>Home</span>
            {pathname === "/" && (
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-primary"
              />
            )}
          </Link>

          {/* Courses Dropdown */}
          <div
            className="relative"
            onMouseEnter={openCoursesHover}
            onMouseLeave={closeCoursesHover}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => {
                setProgramsOpen(false);
                setCoursesOpen((prev) => !prev);
              }}
              aria-expanded={coursesOpen}
              aria-controls="courses-dropdown-menu"
              className={`inline-flex items-center gap-1 py-1 text-sm font-semibold transition-colors focus-visible:outline-none ${
                pathname.startsWith("/courses") || coursesOpen
                  ? "text-primary"
                  : "text-[#0D133D] hover:text-primary"
              }`}
            >
              <span>Courses</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  coursesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {coursesOpen && (
              <div
                id="courses-dropdown-menu"
                className="absolute left-0 top-full pt-3 z-50"
              >
                <div className="w-72 rounded-2xl bg-white/98 backdrop-blur-xl border border-slate-200/90 shadow-[0_24px_60px_-12px_rgba(13,19,61,0.18)] p-3">
                  <div className="px-2 pb-2 mb-2 border-b border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-primary">
                      Course Categories
                    </span>
                    <Link
                      href="/courses"
                      onClick={() => setCoursesOpen(false)}
                      className="text-xs font-bold text-[#0D133D] hover:text-primary inline-flex items-center gap-1"
                    >
                      <span>All</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>

                  <div className="space-y-1 max-h-72 overflow-y-auto">
                    {categories.length > 0 ? (
                      categories.map((cat) => {
                        const Icon = getCategoryIcon(cat.name);
                        return (
                          <Link
                            key={cat._id || cat.name}
                            href={`/courses?category=${encodeURIComponent(cat.name)}`}
                            onClick={() => setCoursesOpen(false)}
                            className="flex items-center gap-3 px-2.5 py-2 rounded-xl hover:bg-slate-50 transition-colors group"
                          >
                            <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                              <Icon className="w-4 h-4" />
                            </div>
                            <span className="text-xs font-bold text-[#0D133D] group-hover:text-primary truncate">
                              {cat.name}
                            </span>
                          </Link>
                        );
                      })
                    ) : (
                      <Link
                        href="/courses"
                        onClick={() => setCoursesOpen(false)}
                        className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-slate-50 text-xs font-bold text-primary"
                      >
                        <BookOpen className="w-4 h-4" />
                        <span>Browse All Courses</span>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Programs Mega-Menu Trigger */}
          <div
            className="relative"
            onMouseEnter={openProgramsHover}
            onMouseLeave={closeProgramsHover}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setProgramsOpen((prev) => !prev)}
              aria-expanded={programsOpen}
              aria-controls="online-programs-menu"
              className={`inline-flex items-center gap-1 py-1 text-sm font-semibold transition-colors focus-visible:outline-none ${
                programsOpen
                  ? "text-primary"
                  : "text-[#0D133D] hover:text-primary"
              }`}
            >
              <span>Programs</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  programsOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {programsOpen && (
              <div
                id="online-programs-menu"
                className="absolute left-0 top-full pt-3 z-50"
              >
                <div className="w-[540px] rounded-2xl bg-white/98 backdrop-blur-xl border border-slate-200/90 shadow-[0_24px_60px_-12px_rgba(13,19,61,0.18)] p-4">
                  <div className="flex items-center justify-between px-2 pb-3 mb-2 border-b border-slate-100">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#0745F2]">
                        Cohort-Based Programs
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Live mentor-led cohorts with real production capstones
                      </p>
                    </div>
                    <Link
                      href="/courses"
                      onClick={() => setProgramsOpen(false)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0D133D] hover:text-[#0745F2] transition-colors"
                    >
                      <span>All Tracks</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {catalogLoading ? (
                      [1, 2, 3, 4].map((i) => (
                        <div
                          key={i}
                          className="h-16 rounded-xl bg-slate-100 animate-pulse"
                        />
                      ))
                    ) : navPrograms.length > 0 ? (
                      navPrograms.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.id}
                            href={item.href}
                            onClick={() => setProgramsOpen(false)}
                            className="flex items-start gap-3 p-3 rounded-xl border border-transparent hover:border-slate-200/80 hover:bg-slate-50/90 transition-all group"
                          >
                            <div className="w-9 h-9 rounded-xl bg-[#0745F2]/10 text-[#0745F2] flex items-center justify-center shrink-0 group-hover:bg-[#0745F2] group-hover:text-white transition-colors">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-bold text-[#0D133D] leading-snug truncate">
                                {item.title}
                              </p>
                              <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                                {item.subtitle}
                              </p>
                            </div>
                          </Link>
                        );
                      })
                    ) : (
                      <Link
                        href="/courses"
                        onClick={() => setProgramsOpen(false)}
                        className="col-span-2 flex items-center justify-center gap-2 p-4 rounded-xl bg-slate-50 text-xs font-bold text-[#0745F2]"
                      >
                        <BookOpen className="w-4 h-4" />
                        <span>Browse Course Catalog</span>
                      </Link>
                    )}
                  </div>

                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-3 px-2">
                    <div className="flex items-center gap-2 text-[11px] text-slate-600">
                      <Sparkles className="w-3.5 h-3.5 text-[#0745F2] shrink-0" />
                      <span>Need help choosing the right career path?</span>
                    </div>
                    <Link
                      href="/admission"
                      onClick={() => setProgramsOpen(false)}
                      className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0745F2]/10 hover:bg-[#0745F2] text-[#0745F2] hover:text-white text-xs font-bold transition-colors"
                    >
                      <span>Free Counseling</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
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
                className={`relative py-1 text-sm font-semibold transition-colors ${
                  active
                    ? "text-primary"
                    : "text-[#0D133D] hover:text-primary"
                }`}
              >
                <span>{item.name}</span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-primary"
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Right Actions */}
        <div className="hidden sm:flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              if (pathname === "/") {
                window.dispatchEvent(new CustomEvent("open-enquire-modal"));
              } else {
                window.location.href = "/?enquire=1";
              }
            }}
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary hover:bg-[#0535C4] text-white text-xs sm:text-sm font-bold shadow-[0_6px_18px_-4px_rgba(7,69,242,0.45)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
          >
            <span>Enquire Now</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
          {isAuthenticated ? (
            <Link
              href={dashboardHref}
              className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-slate-200/90 bg-white hover:bg-slate-50 text-[#0D133D] hover:text-primary hover:border-[#0745F2]/40 text-xs sm:text-sm font-semibold shadow-sm hover:-translate-y-0.5 transition-all duration-200"
            >
              <LayoutDashboard className="w-4 h-4 text-primary" />
              <span>Dashboard</span>
            </Link>
          ) : (
            <Link
              href="/user/login"
              className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-slate-200/90 bg-white hover:bg-slate-50 text-[#0D133D] hover:text-primary hover:border-[#0745F2]/40 text-xs sm:text-sm font-semibold shadow-sm hover:-translate-y-0.5 transition-all duration-200"
            >
              <LogIn className="w-4 h-4 text-primary group-hover:translate-x-0.5 transition-transform" />
              <span>Login</span>
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setOpen((prev) => !prev);
          }}
          className="lg:hidden p-2 rounded-xl text-[#0D133D] hover:bg-slate-100 border border-slate-200/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0745F2]"
          aria-label={open ? "Close Menu" : "Open Menu"}
          aria-expanded={open}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {open && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="lg:hidden bg-white/98 backdrop-blur-xl border-t border-slate-200/80 px-4 py-5 shadow-[0_24px_48px_rgba(13,19,61,0.16)]"
        >
          <div className="max-w-7xl mx-auto flex flex-col space-y-1.5">
            <Link
              href="/courses"
              onClick={() => setOpen(false)}
              className="px-3.5 py-2.5 rounded-xl bg-[#0745F2]/[0.08] border border-[#0745F2]/20 text-[#0745F2] text-sm font-semibold flex items-center justify-between"
            >
              <span>Online Programs</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            {links.map((item) => {
              const active = pathname === item.path;
              return (
                <Link
                  key={item.name}
                  href={item.path}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`px-3.5 py-2.5 rounded-xl text-sm transition-colors ${
                    active
                      ? "bg-slate-100 text-[#0745F2] font-bold"
                      : "text-slate-700 hover:text-[#0D133D] hover:bg-slate-100/80 font-medium"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
            <div className="pt-3 mt-2 border-t border-slate-200/80 grid grid-cols-2 gap-2.5">
              <Link
                href={isAuthenticated ? dashboardHref : "/user/login"}
                onClick={() => setOpen(false)}
                className="text-center py-2.5 rounded-xl border border-slate-200 bg-white text-[#0D133D] text-sm font-semibold inline-flex items-center justify-center gap-1.5"
              >
                {isAuthenticated ? (
                  <>
                    <LayoutDashboard className="w-4 h-4 text-primary" />
                    <span>Dashboard</span>
                  </>
                ) : (
                  <>
                    <LogIn className="w-4 h-4 text-primary" />
                    <span>Login</span>
                  </>
                )}
              </Link>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  if (pathname === "/") {
                    window.dispatchEvent(new CustomEvent("open-enquire-modal"));
                  } else {
                    window.location.href = "/?enquire=1";
                  }
                }}
                className="text-center py-2.5 rounded-xl bg-[#0745F2] hover:bg-[#0535C4] text-white text-sm font-semibold shadow-sm cursor-pointer"
              >
                Enquire Now
              </button>
            </div>
            {settings.supportPhone && (
              <a
                href={`tel:${settings.supportPhone.replace(/[^0-9+]/g, "")}`}
                className="mt-2 flex items-center justify-center gap-2 py-2 text-xs font-semibold text-slate-600"
              >
                <Phone className="w-3.5 h-3.5 text-[#0745F2]" />
                <span>Admission Helpline: {settings.supportPhone}</span>
              </a>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
