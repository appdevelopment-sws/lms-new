"use client";

import { useEffect, useState, useCallback } from "react";
import {
  BarChart3,
  BookOpen,
  Code2,
  Cpu,
  GraduationCap,
  HeartPulse,
  Layers,
  Megaphone,
  Palette,
  ShieldCheck,
} from "lucide-react";
import { courseService } from "@/services/course.service";

export const DOMAIN_CARD_THEMES = [
  {
    color: "text-[#0745F2] bg-blue-50 border-blue-200/80",
    surface: "from-white via-[#F4F8FF] to-[#E8F0FF]",
    accent: "blue",
  },
  {
    color: "text-amber-600 bg-amber-50 border-amber-200/80",
    surface: "from-white via-[#FFFDF6] to-[#FEF3C7]/45",
    accent: "amber",
  },
  {
    color: "text-emerald-600 bg-emerald-50 border-emerald-200/80",
    surface: "from-white via-[#F4FDF9] to-[#D1FAE5]/45",
    accent: "emerald",
  },
  {
    color: "text-indigo-600 bg-indigo-50 border-indigo-200/80",
    surface: "from-white via-[#F6F7FF] to-[#E0E7FF]/60",
    accent: "indigo",
  },
  {
    color: "text-rose-600 bg-rose-50 border-rose-200/80",
    surface: "from-white via-[#FFF6F8] to-[#FFE4E6]/55",
    accent: "rose",
  },
];

export function getCategoryIcon(label = "") {
  const lower = String(label).toLowerCase();
  if (lower.includes("data") || lower.includes("analytic") || lower.includes("bi")) return BarChart3;
  if (lower.includes("web") || lower.includes("dev") || lower.includes("stack") || lower.includes("code")) return Code2;
  if (lower.includes("market") || lower.includes("growth") || lower.includes("seo")) return Megaphone;
  if (lower.includes("cyber") || lower.includes("sec")) return ShieldCheck;
  if (lower.includes("design") || lower.includes("ui") || lower.includes("ux")) return Palette;
  if (lower.includes("med") || lower.includes("neet") || lower.includes("bio")) return HeartPulse;
  if (lower.includes("eng") || lower.includes("jee") || lower.includes("tech")) return Cpu;
  if (lower.includes("foundation") || lower.includes("junior") || lower.includes("school")) return GraduationCap;
  if (lower.includes("free") || lower.includes("series")) return BookOpen;
  return Layers;
}

let cachedCatalog = null;
let inflightPromise = null;

async function fetchCatalogFromApi(force = false) {
  if (!force && cachedCatalog) return cachedCatalog;
  if (!force && inflightPromise) return inflightPromise;

  inflightPromise = Promise.allSettled([
    courseService.getAllCourses({ limit: 100 }),
    courseService.getAllCategories(),
  ])
    .then(([coursesRes, categoriesRes]) => {
      const courses =
        coursesRes.status === "fulfilled" && coursesRes.value
          ? Array.isArray(coursesRes.value)
            ? coursesRes.value
            : coursesRes.value.courses || []
          : [];

      const rawCategories =
        categoriesRes.status === "fulfilled" && categoriesRes.value
          ? Array.isArray(categoriesRes.value)
            ? categoriesRes.value
            : categoriesRes.value.categories || []
          : [];

      const categories = rawCategories.filter((c) => c && c.name && c.isActive !== false);
      const hasError =
        coursesRes.status === "rejected" && categoriesRes.status === "rejected";

      const result = { courses, categories, hasError };
      if (!hasError) {
        cachedCatalog = result;
      }
      return result;
    })
    .finally(() => {
      inflightPromise = null;
    });

  return inflightPromise;
}

export function formatCourseDuration(minutes) {
  if (!minutes || minutes <= 0) return "Self-Paced";
  const hours = Math.round(minutes / 60);
  if (hours >= 1) return `${hours} Hours`;
  return `${minutes} Mins`;
}

export function formatCoursePrice(course) {
  if (!course) return "Admission Open";
  if (course.isFree || course.price === 0) return "100% Free";
  if (course.discountPrice) return `₹${course.discountPrice}`;
  if (course.price) return `₹${course.price}`;
  return "Admission Open";
}

export function usePublicCatalog() {
  const [state, setState] = useState(() => ({
    courses: cachedCatalog?.courses || [],
    categories: cachedCatalog?.categories || [],
    isLoading: !cachedCatalog,
    error: false,
  }));

  const load = useCallback(async (force = false) => {
    if (force || !cachedCatalog) {
      setState((prev) => ({ ...prev, isLoading: true, error: false }));
    }
    const res = await fetchCatalogFromApi(force);
    setState({
      courses: res.courses,
      categories: res.categories,
      isLoading: false,
      error: res.hasError,
    });
  }, []);

  useEffect(() => {
    let active = true;
    fetchCatalogFromApi(false).then((res) => {
      if (!active) return;
      setState({
        courses: res.courses,
        categories: res.categories,
        isLoading: false,
        error: res.hasError,
      });
    });
    return () => {
      active = false;
    };
  }, []);

  const refetch = useCallback(() => load(true), [load]);

  return { ...state, refetch };
}
