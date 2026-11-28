"use client";

import { Menu, X, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { brandName } from "../contants";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClick = () => setOpen(false);
    if (open) document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [open]);

  const links = [
    { name: "Programs", path: "/courses" },
    { name: "Admissions", path: "/admission" },
    { name: "About", path: "/about" },
    { name: "Gallery", path: "/gallery" },
    { name: "Journal", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#FAF9F6]/85 backdrop-blur-xl border-b border-neutral-200/80 py-3.5"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="h-8 w-8 rounded-lg bg-neutral-950 p-1.5 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
            <img
              src="/images/logo.png"
              alt={brandName}
              className="w-full h-full object-contain brightness-0 invert"
            />
          </div>
          <span className="text-base font-semibold tracking-tight text-neutral-950">
            {brandName}
          </span>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-7">
          {links.map((item) => {
            const active = pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`text-[13px] tracking-wide transition-colors duration-200 ${
                  active
                    ? "text-neutral-950 font-semibold"
                    : "text-neutral-500 hover:text-neutral-950 font-medium"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/user/login"
            className="text-[13px] font-medium text-neutral-600 hover:text-neutral-950 px-3 py-2 transition-colors"
          >
            Student Portal
          </Link>
          <Link
            href="/admission"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-neutral-950 hover:bg-[#0F6F7C] text-white text-[13px] font-medium transition-all duration-300"
          >
            <span>Apply 2026</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setOpen(!open);
          }}
          className="md:hidden p-2 rounded-full text-neutral-900 hover:bg-neutral-200/60 transition"
          aria-label="Toggle Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="md:hidden absolute top-full left-0 right-0 bg-[#FAF9F6]/98 backdrop-blur-2xl border-b border-neutral-200 px-6 py-6 shadow-xl"
        >
          <div className="flex flex-col space-y-4">
            {links.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                onClick={() => setOpen(false)}
                className={`text-base font-medium py-1 border-b border-neutral-100 ${
                  pathname === item.path ? "text-[#0F6F7C]" : "text-neutral-800"
                }`}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-3 flex flex-col gap-2.5">
              <Link
                href="/admission"
                onClick={() => setOpen(false)}
                className="w-full text-center py-3 rounded-full bg-neutral-950 text-white text-sm font-medium"
              >
                Apply for Admission 2026
              </Link>
              <Link
                href="/user/login"
                onClick={() => setOpen(false)}
                className="w-full text-center py-3 rounded-full border border-neutral-300 text-neutral-800 text-sm font-medium"
              >
                Student Portal
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
