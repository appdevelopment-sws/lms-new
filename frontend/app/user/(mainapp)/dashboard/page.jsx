"use client";
import { useSelector } from "react-redux";
import Courses from "../courses/page";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { admissionService } from "@/services/admission.service";
import { courseService } from "@/services/course.service";
import { getMediaUrl } from "@/app/utils/getAssetsUrl";
import {
  BookOpen,
  GraduationCap,
  PlayCircle,
  Sparkles,
  ArrowRight,
  Award,
  CheckCircle2,
} from "lucide-react";

const DEFAULT_THUMBNAIL = "/images/smartLearning.png";

export default function UserDashboard() {
  const { status, user } = useSelector((state) => state.auth);
  const { courses = [] } = useSelector((state) => state.course);

  const router = useRouter();
  const [hasAdmission, setHasAdmission] = useState(null);
  const [enrolledItems, setEnrolledItems] = useState([]);

  useEffect(() => {
    const checkUserAdmission = async () => {
      try {
        const res = await admissionService.checkAdmission();
        setHasAdmission(res?.hasAdmission === true);
      } catch {
        setHasAdmission(false);
      }
    };

    checkUserAdmission();
  }, []);

  useEffect(() => {
    if (!hasAdmission) return;
    const fetchEnrolled = async () => {
      try {
        const data = await courseService.getEnrolledCourses({ limit: 6 });
        if (Array.isArray(data?.enrolledCourses)) {
          setEnrolledItems(data.enrolledCourses);
        }
      } catch {
        // Non-blocking: catalog still renders below
      }
    };
    fetchEnrolled();
  }, [hasAdmission]);

  const enrolledIds = useMemo(
    () =>
      enrolledItems
        .map((item) => item?.course?._id)
        .filter(Boolean),
    [enrolledItems]
  );

  const freeCoursesCount = useMemo(
    () =>
      courses.filter((c) => Boolean(c.isFree) || Number(c.price) === 0).length,
    [courses]
  );

  if (status === "loading" || hasAdmission === null) {
    return (
      <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8 animate-pulse">
          <div className="h-44 rounded-3xl bg-slate-200" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[...Array(3)].map((_, idx) => (
              <div key={idx} className="h-80 rounded-2xl bg-slate-200" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!hasAdmission) {
    return (
      <div className="min-h-[calc(100dvh-4rem)] bg-slate-50 flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xl shadow-blue-950/5">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0D133D] to-[#0745F2] text-[#FFB800] shadow-lg">
            <GraduationCap className="h-8 w-8" />
          </div>
          <h1 className="text-2xl font-extrabold text-[#0D133D]">
            Complete Your Admission
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            You haven&apos;t completed your student admission yet. Register now to unlock courses, live sessions, and study resources.
          </p>
          <button
            type="button"
            onClick={() => router.push("/admission")}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0745F2] px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-[#0D133D] transition-colors"
          >
            Get Admission
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">


        {/* Continue Learning Strip (shown when enrolled) */}
        {enrolledItems.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-extrabold text-[#0D133D]">
                  Continue Learning
                </h2>
                <p className="text-xs sm:text-sm text-slate-500">
                  Jump back into your active enrollments
                </p>
              </div>
              <Link
                href="/user/mycourses"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0745F2] hover:text-[#0D133D] transition-colors"
              >
                View all
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {enrolledItems.slice(0, 3).map((enrollment) => {
                const course = enrollment?.course;
                if (!course) return null;
                const progress = Math.min(
                  100,
                  Math.max(0, Math.round(enrollment?.progress?.percentage || 0))
                );
                return (
                  <Link
                    key={enrollment._id || course._id}
                    href={`/user/courses/${course._id}/${course.slug || course._id}`}
                    className="group flex items-center gap-4 rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#0745F2]/40 hover:shadow-md"
                  >
                    <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                      <img
                        src={
                          course.thumbnail
                            ? getMediaUrl(course.thumbnail)
                            : DEFAULT_THUMBNAIL
                        }
                        alt={course.title}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = DEFAULT_THUMBNAIL;
                        }}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0 flex-1 space-y-2">
                      <h3 className="text-sm font-bold text-[#0D133D] line-clamp-1 group-hover:text-[#0745F2] transition-colors">
                        {course.title}
                      </h3>
                      <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
                        <span className="inline-flex items-center gap-1 text-emerald-600">
                          <CheckCircle2 className="h-3 w-3" />
                          {progress === 100 ? "Completed" : `${progress}% complete`}
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#0745F2] to-emerald-500 transition-all"
                          style={{ width: `${Math.max(4, progress)}%` }}
                        />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* Explore Catalog */}
        <Courses enrolledIds={enrolledIds} embedded />
      </div>
    </div>
  );
}
